// One careful way to ask the GitHub API for data, shared by useRelease and useRepoStats.
//
// GitHub only allows 60 requests per hour per visitor without a token. So we:
//  1. remember each answer for 30 minutes in the browser (localStorage),
//  2. let several callers share one request that is already running,
//  3. give up after 8 seconds instead of waiting forever,
//  4. fall back to an older saved answer if GitHub is down or rate limiting us.

const FRESH_FOR = 30 * 60 * 1000
const TIMEOUT = 8000

const running = new Map<string, Promise<unknown>>()

interface Saved<T> { time: number; data: T }

// Browser storage can be missing or blocked (private windows), so every use is wrapped.
function readSaved<T>(key: string): Saved<T> | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as Saved<T>) : null
  } catch {
    return null
  }
}

function writeSaved<T>(key: string, data: T) {
  try {
    localStorage.setItem(key, JSON.stringify({ time: Date.now(), data }))
  } catch {
    /* storage full or blocked: carry on without it */
  }
}

/**
 * `pick` turns GitHub's big response into the small object we need.
 * Only that small object is saved, so storage stays tiny.
 *
 * `isValid` checks a saved answer still has the shape the code expects. If we change what
 * `pick` returns later, answers saved by the old code fail this check and are thrown away,
 * so nobody gets stuck with an old, differently shaped answer (which shows up as `undefined`).
 */
// `Raw` is the shape of GitHub's reply; each caller says what it expects through the type of its `pick` function.
export function fetchGithub<Raw, T>(url: string, pick: (json: Raw) => T, isValid: (data: T) => boolean = () => true): Promise<T> {
  const key = `ql:${url}`
  const found = readSaved<T>(key)
  const saved = found && isValid(found.data) ? found : null

  if (saved && Date.now() - saved.time < FRESH_FOR) return Promise.resolve(saved.data)

  const existing = running.get(key) as Promise<T> | undefined
  if (existing) return existing

  const request = (async () => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT)
    try {
      const res = await fetch(url, { signal: controller.signal })
      if (!res.ok) throw new Error(`GitHub API returned ${res.status}`)
      const data = pick((await res.json()) as Raw)
      writeSaved(key, data)
      return data
    } catch (e) {
      if (saved) return saved.data // an old answer beats no answer
      throw e
    } finally {
      clearTimeout(timer)
      running.delete(key)
    }
  })()

  running.set(key, request)
  return request
}
