import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'
import { buildThemeConfig, locales as LOCALES, type LocaleDef } from './locales'

const SITE = 'https://quicklook.fluenteam.app'

// The languages are registered in ./locales/index.ts (one small file per language).
// Everything below that depends on the list of languages is built from it, so adding a language never touches this file.
// Only the home page is translated; the documentation stays in English.
const root = LOCALES.find((l) => l.root)!
const translated = LOCALES.filter((l) => !l.root)
const homePath = (l: LocaleDef) => (l.root ? '/' : `/${l.code}/`)

// `hreflang` is the code Google uses to know which page is for which language
const HOME_LANGUAGES = LOCALES.map((l) => ({ hreflang: l.hreflang, path: homePath(l) }))

// Matches files of a translated language: 'zh/index.md' -> 'zh'
const codes = translated.map((l) => l.code).join('|')
const LANGUAGE_FOLDER = new RegExp(`^(${codes})/`)
const HOME_FILE = new RegExp(`^((${codes})/)?index\\.md$`)

export default defineConfig({
  title: root.title,
  description: 'Bring macOS Quick Look to Windows — instant file previews with Space.',
  lang: root.lang,
  cleanUrls: true,

  // The home page of every language lives in one folder, docs/home/<code>/index.md, so docs/ does not fill up
  // with one folder per language. `rewrites` moves each file to its real address:
  // docs/home/en/index.md -> /   and   docs/home/zh/index.md -> /zh/
  rewrites: Object.fromEntries(
    LOCALES.map((l) => [`home/${l.code}/index.md`, l.root ? 'index.md' : `${l.code}/index.md`]),
  ),

  sitemap: {
    hostname: SITE,
    // Tells Google which home pages are translations of each other
    transformItems(items) {
      const homeLinks = HOME_LANGUAGES.map(({ hreflang, path }) => ({
        lang: hreflang,
        url: `${SITE}${path}`,
      }))
      const homePaths = HOME_LANGUAGES.map(({ path }) => path.replace(/^\//, ''))
      return items.map((item) => {
        if (homePaths.includes(item.url)) item.links = homeLinks
        return item
      })
    },
  },

  // Each language is a folder: docs/zh/index.md is served at /zh/, docs/ja/index.md at /ja/.
  // English stays in the root folder, so its addresses do not change.
  locales: {
    root: { label: root.label, lang: root.lang },
    ...Object.fromEntries(
      translated.map((l) => [
        l.code,
        {
          label: l.label,
          lang: l.lang,
          link: homePath(l),
          title: l.title,
          description: l.description,
          themeConfig: buildThemeConfig(l.code, l.labels!),
        },
      ]),
    ),
  },

  transformPageData(pageData) {
    // Which language is this page? Files in docs/zh/ and docs/ja/ are translated; everything else is English.
    const folder = pageData.relativePath.match(LANGUAGE_FOLDER)?.[1]
    const language = translated.find((l) => l.code === folder) ?? root
    const isHome = HOME_FILE.test(pageData.relativePath)

    // Home pages (English, Chinese, Japanese): the text is in docs/.vitepress/locales/*/messages.json and is drawn by
    // HomeHero.vue, so the index.md files hold no hero/features for VitePress to draw itself.
    if (isHome) {
      pageData.frontmatter.markdownStyles = false // keeps documentation styles off the home page
    }

    // Adds <link rel="canonical"> to every page so Google knows the one true URL.
    // A translated page points to itself: each language is its own page, not a copy of the English one.
    const path = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonicalUrl = `${SITE}/${path}`

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonicalUrl }],
      // Share card text, in this page's language (it was the same English text on every page before)
      ['meta', { property: 'og:title', content: language.title }],
      ['meta', { property: 'og:description', content: language.description }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:locale', content: language.ogLocale }],
    )

    // Home pages list all their language versions, so Google shows the right one to the right people.
    // `x-default` is the page to show when no language matches: the English home page.
    if (isHome) {
      for (const { hreflang, path: p } of HOME_LANGUAGES) {
        pageData.frontmatter.head.push([
          'link',
          { rel: 'alternate', hreflang, href: `${SITE}${p}` },
        ])
      }
      pageData.frontmatter.head.push([
        'link',
        { rel: 'alternate', hreflang: 'x-default', href: `${SITE}/` },
      ])
    }
  },

  // Shows each page's `description` as an intro line under its title
  markdown: {
    config(md) {
      const close =
        md.renderer.rules.heading_close ??
        ((tokens, i, options, _env, self) => self.renderToken(tokens, i, options))

      md.renderer.rules.heading_close = (tokens, i, options, env, self) => {
        const html = close(tokens, i, options, env, self)
        const intro = env.frontmatter?.description
        const skip = ['features/overview.md', 'resources/changelog.md']
        if (tokens[i].tag !== 'h1' || !intro || skip.includes(env.relativePath)) return html
        return `${html}<p class="ql-lead">${md.utils.escapeHtml(intro)}</p>`
      }
    },
  },

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' }],
    ['link', { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' }],
    ['link', { rel: 'icon', href: '/favicon-16.png', type: 'image/png', sizes: '16x16' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap', rel: 'stylesheet' }],
    ['meta', { name: 'google-site-verification', content: 'l0niT5ag7cEyBXdJxI1W86455TB776vSRfNSepwSp_Q' }],
    // Colour of the phone browser bar. It matches the blue glow at the very top of the page, then changes to the
    // plain page colour once you scroll away from it. The two media metas are the no-JavaScript fallback; the
    // script keeps ONE tag in sync with the site's own light/dark switch (which can differ from the phone's).
    ['meta', { name: 'theme-color', content: '#e6edf4', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#021425', media: '(prefers-color-scheme: dark)' }],
    [
      'script',
      {},
      `(function(){var d=document,r=d.documentElement,m=null,last='';function set(){var dk=r.classList.contains('dark'),top=window.scrollY<320,c=dk?(top?'#021425':'#02060d'):(top?'#e6edf4':'#f5f6f9');if(c===last)return;last=c;if(!m){d.querySelectorAll('meta[name="theme-color"]').forEach(function(e){e.remove()});m=d.createElement('meta');m.name='theme-color';d.head.appendChild(m)}m.content=c}set();new MutationObserver(set).observe(r,{attributes:true,attributeFilter:['class']});window.addEventListener('scroll',set,{passive:true})})()`,
    ],
    // og:title, og:description, og:url and og:locale are added per page in transformPageData above.
    ['meta', { property: 'og:image', content: `${SITE}/og-image.jpg` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'QuickLook' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE}/og-image.jpg` }],
    // Structured data: tells Google the site name and links the site to the QuickLook software.
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            name: 'QuickLook',
            url: `${SITE}/`,
          },
          {
            '@type': 'SoftwareApplication',
            name: 'QuickLook',
            description: 'Press Space to instantly preview files on Windows, like macOS Quick Look.',
            operatingSystem: 'Windows',
            applicationCategory: 'UtilitiesApplication',
            url: `${SITE}/`,
            downloadUrl: 'https://github.com/QL-Win/QuickLook/releases',
            license: 'https://www.gnu.org/licenses/gpl-3.0.html',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            sameAs: ['https://github.com/QL-Win/QuickLook'],
          },
        ],
      }),
    ],
  ],

  themeConfig: {
    logo: '/logo-flat.svg',
    siteTitle: 'QuickLook',

    search: {
      provider: 'local',
    },

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Installation', link: '/guide/installation' },
      { text: 'Features', link: '/features/overview' },
      {
        text: 'GitHub',
        items: [
          { text: 'Repository', link: 'https://github.com/QL-Win/QuickLook' },
          { text: 'Releases', link: 'https://github.com/QL-Win/QuickLook/releases' },
          { text: 'Issues', link: 'https://github.com/QL-Win/QuickLook/issues' },
          { text: 'Discussions', link: 'https://github.com/QL-Win/QuickLook/discussions' },
        ],
      },
    ],

    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/guide/introduction' },
          { text: 'Installation', link: '/guide/installation' },
          { text: 'Quick Start', link: '/guide/quick-start' },
        ],
      },
      {
        text: 'Features',
        items: [
          { text: 'Overview', link: '/features/overview' },
          { text: 'File Support', link: '/features/file-support' },
          { text: 'Plugins', link: '/features/plugins' },
        ],
      },
      {
        text: 'Resources',
        items: [
          { text: 'System Requirements', link: '/resources/requirements' },
          { text: 'Troubleshooting', link: '/resources/troubleshooting' },
          { text: 'Changelog', link: '/resources/changelog' },
          // { text: 'GitHub Repository', link: 'https://github.com/QL-Win/QuickLook', target: '_blank' },
        ],
      },
    ],

    // No `socialLinks`: the GitHub icon's place in the nav bar is taken by the language switcher
    // (theme/components/LangSwitcher.vue). GitHub is still one click away in the "GitHub" menu.

    footer: {
      message: 'Released under the GPL-3.0 License.',
      copyright: `© ${new Date().getFullYear()} QL-Win · Designed by <a href="https://github.com/adnan-bhaldar" target="_blank" rel="noopener">Adnan Bhaldar</a>`,
    },

    // editLink: {
    //   pattern: 'https://github.com/QL-Win/QuickLook-Website/edit/main/docs/:path',
    //   text: 'Edit this page on GitHub',
    // },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
})