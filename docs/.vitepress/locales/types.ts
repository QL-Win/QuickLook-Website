// What every language has to provide. Each language is one file in this folder (en.ts, zh.ts, ja.ts)
// and is registered in index.ts.
export interface LocaleDef {
    /** Folder and URL: 'zh' -> docs/zh/ and /zh/. English is the root language and has no folder. */
    code: string
    /** True for the language that lives at the site root (/). Only one language can be the root. */
    root?: boolean
    /** The name shown in the language switcher, written in that language */
    label: string
    /** The <html lang> value, e.g. 'zh-Hans' */
    lang: string
    /** The code Google uses to tell which page is for which language, e.g. 'en', 'zh-Hans', 'ja' */
    hreflang: string
    /** The og:locale value, e.g. 'zh_CN' */
    ogLocale: string
    /** Browser tab title and share-card title of this language's home page */
    title: string
    /** Meta description and share-card text of this language's home page */
    description: string
    /** All page text, from the language's messages.json */
    messages: Record<string, string>
    /** Labels for the nav bar, footer and VitePress's built-in buttons (not needed for the root language) */
    labels?: NavLabels
}

export interface NavLabels {
    home: string
    installation: string
    features: string
    github: { repository: string; releases: string; issues: string; discussions: string }
    footerMessage: string
    // VitePress's own small UI texts
    langMenu: string
    appearance: string
    lightMode: string
    darkMode: string
    menu: string
    backToTop: string
    skipToContent: string
}
