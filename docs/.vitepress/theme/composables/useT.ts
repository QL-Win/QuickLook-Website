import { useData } from 'vitepress'
import { locales } from '../../locales'

// The text of every language comes from the list in docs/.vitepress/locales/index.ts
// (one messages.json per language folder). English is the complete one. A key missing from another language
// falls back to English, so a half-finished translation never shows a blank or a raw key.
// VitePress calls the root language 'root'; the others are named by their folder ('zh', 'ja').
const messages: Record<string, Record<string, string>> = Object.fromEntries(
    locales.map((l) => [l.root ? 'root' : l.code, l.messages]),
)
const en = messages.root

// The language of the page you are on: 'root' (English), 'zh' or 'ja'.
// VitePress works it out from the URL (/zh/... -> 'zh').
export function useT() {
    const { localeIndex } = useData()

    // t('hero.download')  or  t('cta.downloadTag', { tag: 'v1.2.3' }) where the text is "Download {tag}"
    function t(key: string, vars: Record<string, string | number> = {}): string {
        const text = messages[localeIndex.value]?.[key] ?? en[key] ?? key
        return text.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`))
    }

    // The home page of this language: '/', '/zh/' or '/ja/'
    const homePath = () => (localeIndex.value === 'root' ? '/' : `/${localeIndex.value}/`)

    return { t, homePath }
}
