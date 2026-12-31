import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  title: 'QuickLook - Instant File Previews for Windows',
  description: 'Bring macOS Quick Look to Windows — instant file previews with Space.',
  lang: 'en-US',
  cleanUrls: true,

  sitemap: {
    hostname: 'https://quicklook.fluenteam.app',
  },

  transformPageData(pageData) {
    // Home page: hand `hero` and `features` to HomeHero.vue under new names.
    // VitePress then finds nothing to draw itself, so `layout: home` shows
    // only the new design. You still edit the text in docs/index.md as usual.
    if (pageData.relativePath === 'index.md') {
      const { hero, features, ...rest } = pageData.frontmatter
      pageData.frontmatter = {
        ...rest,
        homeHero: hero,
        homeFeatures: features,
        markdownStyles: false, // keeps documentation styles off the home page
      }
    }

    // Adds <link rel="canonical"> to every page so Google knows the one true URL
    const path = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonicalUrl = `https://quicklook.fluenteam.app/${path}`

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push([
      'link',
      { rel: 'canonical', href: canonicalUrl },
    ])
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
    ['meta', { property: 'og:title', content: 'QuickLook - Instant File Previews for Windows' }],
    ['meta', { property: 'og:description', content: 'Bring macOS Quick Look to Windows. Press Space to instantly preview images, videos, PDFs, code, and 300+ file formats — no app needed.' }],
    ['meta', { property: 'og:image', content: 'https://quicklook.fluenteam.app/og-image.jpg' }],
    ['meta', { property: 'og:url', content: 'https://quicklook.fluenteam.app' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'QuickLook' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://quicklook.fluenteam.app/og-image.jpg' }],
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
            url: 'https://quicklook.fluenteam.app/',
          },
          {
            '@type': 'SoftwareApplication',
            name: 'QuickLook',
            description: 'Press Space to instantly preview files on Windows, like macOS Quick Look.',
            operatingSystem: 'Windows',
            applicationCategory: 'UtilitiesApplication',
            url: 'https://quicklook.fluenteam.app/',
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

    socialLinks: [
      { icon: 'github', link: 'https://github.com/QL-Win/QuickLook-Website' },
    ],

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
