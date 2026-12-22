import { ref } from 'vue'
import { fetchGithub } from './fetchGithub'

const GITHUB_API = 'https://api.github.com/repos/QL-Win/QuickLook/releases/latest'
const RELEASES_PAGE = 'https://github.com/QL-Win/QuickLook/releases'

export interface Release {
  tag: string
  version: string
  url: string       // direct link to the .exe installer
  name: string
  publishedAt: string
}

// Shared state: every component that calls useRelease() sees the same values
const release = ref<Release | null>(null)
const loading = ref(false)
const error = ref('')
// What a download button should show: nothing, "preparing" (looking up the file) or "started"
const downloadState = ref<'idle' | 'preparing' | 'started'>('idle')

// The parts of GitHub's "latest release" reply that we use
interface GithubAsset {
  name: string
  browser_download_url: string
}
interface GithubRelease {
  tag_name?: string
  published_at?: string
  assets?: GithubAsset[]
}

// Picks the installer we want out of GitHub's response.
// Each release has several files (.exe, .msi, .zip, .7z, .appx); we want the .exe installer,
// which is named like QuickLook-4.5.0.exe.
function toRelease(data: GithubRelease): Release {
  const assets = data.assets ?? []
  const exe =
    assets.find((a) => /^QuickLook-[\d.]+\.exe$/i.test(a.name)) ??
    assets.find((a) => a.name.toLowerCase().endsWith('.exe') && !a.name.toLowerCase().includes('arm'))

  if (!exe) throw new Error('No .exe asset in latest release')

  const tag = data.tag_name ?? ''
  return {
    tag,
    version: tag.replace(/^v/, ''),
    url: exe.browser_download_url,
    name: exe.name,
    publishedAt: data.published_at ?? '',
  }
}

async function fetchRelease(): Promise<Release | null> {
  if (release.value) return release.value

  loading.value = true
  error.value = ''

  try {
    // If another component already asked, this waits for that same request
    release.value = await fetchGithub(GITHUB_API, toRelease, (r) => !!r?.url && !!r?.name)
    return release.value
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
    return null
  } finally {
    loading.value = false
  }
}

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

async function downloadLatest(): Promise<void> {
  if (downloadState.value !== 'idle') return // ignore double clicks

  downloadState.value = 'preparing'
  // At least 900 ms, so the animation is visible even when the release is already loaded
  const [latest] = await Promise.all([fetchRelease(), wait(900)])

  // If GitHub could not be reached, send people to the releases page
  window.location.href = latest ? latest.url : RELEASES_PAGE

  // The animation stops here: the browser has been handed the file
  downloadState.value = 'started'
  await wait(2200)
  downloadState.value = 'idle'
}

export function useRelease() {
  return {
    release,
    loading,
    error,
    downloadState,
    fetchRelease,
    downloadLatest,
  }
}
