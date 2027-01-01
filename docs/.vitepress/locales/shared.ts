import type { NavLabels } from './types'

// Builds the VitePress `themeConfig` of a translated language from its labels,
// so zh.ts and ja.ts only contain words, not structure.
// The nav links go to the English documentation; only "Home" goes to the language's own home page.
export function buildThemeConfig(code: string, l: NavLabels) {
    return {
        nav: [
            { text: l.home, link: `/${code}/` },
            { text: l.installation, link: '/guide/installation' },
            { text: l.features, link: '/features/overview' },
            {
                text: 'GitHub',
                items: [
                    { text: l.github.repository, link: 'https://github.com/QL-Win/QuickLook' },
                    { text: l.github.releases, link: 'https://github.com/QL-Win/QuickLook/releases' },
                    { text: l.github.issues, link: 'https://github.com/QL-Win/QuickLook/issues' },
                    { text: l.github.discussions, link: 'https://github.com/QL-Win/QuickLook/discussions' },
                ],
            },
        ],
        footer: {
            message: l.footerMessage,
            copyright: `© ${new Date().getFullYear()} QL-Win · Designed by <a href="https://github.com/adnan-bhaldar" target="_blank" rel="noopener">Adnan Bhaldar</a>`,
        },
        langMenuLabel: l.langMenu,
        darkModeSwitchLabel: l.appearance,
        lightModeSwitchTitle: l.lightMode,
        darkModeSwitchTitle: l.darkMode,
        sidebarMenuLabel: l.menu,
        returnToTopLabel: l.backToTop,
        skipToContentLabel: l.skipToContent,
    }
}
