# File Structure

A map of the QuickLook website repo. Everything you will normally edit is under `docs/`.

```
quicklook-website/
│
├── package.json                  # npm scripts (docs:dev, docs:build, lint) and dependencies
│                                 #   (VitePress, Tailwind, Lenis, lucide icons, countup, ESLint tools)
├── package-lock.json             # Exact dependency versions (commit this)
├── eslint.config.js              # ESLint rules (JS, TypeScript and Vue files)
├── wrangler.jsonc                # Cloudflare Workers config (serves docs/.vitepress/dist)
├── README.md                     # Project overview and quick start
├── CONTRIBUTING.md               # How to contribute
├── file-structure.md             # This file
│
├── .github/
│   ├── ISSUE_TEMPLATE/           # Bug report, feature request, UI improvement, translation
│   ├── workflows/lint.yml        # "Lint and build": runs lint + build on every PR and push to main
│   ├── workflows/labeler.yml     # Adds labels to PRs automatically
│   ├── labeler.yml               # Which changed files get which label
│   ├── dependabot.yml            # Weekly update PRs for npm packages and GitHub Actions
│   └── PULL_REQUEST_TEMPLATE.md  # PR checklist
│
└── docs/
    │
    ├── home/                     # The home page of every language, one folder each
    │   └── <code>/index.md       #   Two lines: `layout: home` and <HomeHero />. `rewrites` in config.ts serves
    │                             #   home/en/ at / and every other home/<code>/ at /<code>/. The text is in
    │                             #   .vitepress/locales/<code>/messages.json, the design in components/home/
    │
    ├── guide/                    # "Guide" sidebar section
    │   ├── introduction.md       # What QuickLook is and who it is for
    │   ├── installation.md       # Uses the InstallTabs component
    │   └── quick-start.md        # First preview, shortcuts, settings
    │
    ├── features/                 # "Features" sidebar section
    │   ├── overview.md           # Feature cards, comparison, shortcuts
    │   ├── file-support.md       # Uses the FormatTable component
    │   └── plugins.md            # Uses the PluginCard component
    │
    ├── resources/                # "Resources" sidebar section
    │   ├── changelog.md          # Uses ChangelogViewer (live from GitHub)
    │   ├── requirements.md       # System requirements
    │   └── troubleshooting.md    # Common problems and fixes
    │
    ├── public/                   # Served as-is from the site root
    │   ├── favicon.ico / favicon.webp / logo.svg   # logo.svg is the official icon (call-to-action)
    │   ├── logo-flat.svg         # The earlier flat blue icon, used in the navbar and footer
    │   ├── favicon-16.png / favicon-32.png   # Browser tab icons
    │   ├── apple-touch-icon.png  # iPhone/iPad home screen icon (180x180)
    │   ├── icon-192.png / icon-512.png       # App icons used by the manifest
    │   ├── icon-maskable-512.png # Icon with safe padding for round/squircle masks
    │   ├── site.webmanifest      # Web app manifest (name, colours, icons)
    │   ├── preview.webp          # The photo shown in the demo and cards
    │   ├── og-image.jpg          # Link preview image (1200x630)
    │   ├── og-image-hd.jpg       # Same image at 2400x1260 for sharp previews
    │   ├── _headers              # Cloudflare headers: noindex on the workers.dev addresses
    │   └── robots.txt
    │
    └── .vitepress/
        ├── config.ts             # Site config: title, nav, sidebar, head tags (icons, manifest,
        │                         #   theme-color), SEO, sitemap. Builds its languages from locales/
        │
        ├── locales/              # Languages. One folder per language, all listed in index.ts
        │   ├── index.ts          # THE LIST OF LANGUAGES. Add a new language here (steps are inside)
        │   ├── README.md         # Short guide for translators (not a site page)
        │   ├── types.ts          # What each language must provide (name, meta texts, nav words)
        │   ├── shared.ts         # Builds each translated language's nav/footer from its words
        │   ├── en/               # English (the root language, served at /; also the fallback)
        │   │   ├── index.ts      #   Language name, page title and description, html lang codes
        │   │   └── messages.json #   Every text on the home page and the 404 page
        │   └── <code>/           # One folder per translated language (same two files as en/, plus nav and footer words)
        │
        └── theme/
            ├── index.ts          # Theme entry: registers components and page transitions
            ├── Layout.vue        # Wraps the default layout and turns on the behaviours below
            ├── custom.css        # Design tokens (colours, radius scale --ql-r-*, blur), glass header,
            │                     #   search, mobile menu, smooth-scroll rules, home styles
            ├── transitions.ts    # Smooth page-to-page fade (View Transitions API)
            ├── types.ts          # Shared TypeScript types (for example the View Transitions document)
            │
            ├── components/       # Vue components used in pages
            │   ├── home/         # The home page, one file per section
            │   │   ├── HomeHero.vue      # Puts the sections below in order
            │   │   ├── HomeDemo.vue      # Headline, buttons, preview windows and Space key
            │   │   ├── HomeStats.vue     # Stats panel (wraps StatsBanner)
            │   │   ├── HomeFeatures.vue  # Feature cards
            │   │   ├── HomeSteps.vue     # "As simple as pressing Space"
            │   │   ├── HomeFormats.vue   # "Preview anything" chips
            │   │   └── HomeCta.vue       # Final download card
            │   ├── ChangelogViewer.vue   # Release notes from GitHub
            │   ├── DownloadButton.vue    # Downloads the latest .exe
            │   ├── FeatureGrid.vue       # Features overview cards
            │   ├── FormatTable.vue       # File type groups
            │   ├── InstallTabs.vue       # Store / GitHub / WinGet tabs, copy button and toast
            │   ├── LangSwitcher.vue      # Globe button and language list (nav bar), language row (phone menu)
            │   ├── NotFound.vue          # Custom 404 page (shown through the not-found slot)
            │   ├── LearnMore.vue         # Pill links used for "Learn more" / "Next steps" at the end of a docs page
            │   ├── PluginCard.vue        # Plugin cards
            │   ├── SiteFooter.vue        # Floating footer pill (home page only)
            │   ├── ShortcutRow.vue       # Keyboard shortcut list
            │   └── StatsBanner.vue       # GitHub stars, forks, formats, price
            │
            ├── composables/      # Logic without a template (reusable "use..." functions)
            │   ├── fetchGithub.ts        # Cached GitHub requests (shared by the two below)
            │   ├── useRelease.ts         # Latest release and its .exe link
            │   ├── useRepoStats.ts       # Stars, forks, watchers
            │   ├── useReveal.ts          # Fade elements in as they scroll into view
            │   ├── useScrollParallax.ts  # Scroll distance for the floating windows
            │   ├── useSpaceToggle.ts     # Space key behaviour of the home demo
            │   ├── useSmoothScroll.ts    # Lenis inertia scrolling (skipped for reduced motion / touch)
            │   ├── useNavPill.ts         # Sliding highlight pill behind the active nav link
            │   ├── useHeaderScroll.ts    # Tighter header after scrolling
            │   ├── usePointerGlow.ts     # Soft highlight on cards under the pointer
            │   ├── useMenuDismiss.ts     # Phone menu closes on outside tap or Esc
            │   ├── useT.ts               # t('key'): the text of a key in the page's language (English fallback)
            │   └── useThemeSwitch.ts     # Light/dark switch with the ring animation
            │
            └── data/             # Plain lists the components draw (edit wording here)
                ├── home.ts       # Home page lists (which formats, steps, keys, plugins; their text is in locales/)
                ├── features.ts   # Features overview cards
                ├── formats.ts    # File type groups
                ├── plugins.ts    # Plugin cards
                ├── shortcuts.ts  # Keyboard shortcuts
                └── install.ts    # Install tab steps and commands
```

## Where do I change…

| I want to change                                                | Edit                                                                                  |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Text on a docs page                                             | The `.md` file in `docs/guide`, `docs/features` or `docs/resources`                   |
| Home page text (headline, cards, steps, buttons, 404 page)      | `docs/.vitepress/locales/<language>/messages.json`                                    |
| Which steps, chips or cards the home page shows                 | `theme/data/home.ts` (the keys), then add their text to every `messages.json`         |
| A translation, or add a new language                            | `docs/.vitepress/locales/` (see "Translating the site" in CONTRIBUTING.md)            |
| Language switcher (globe button)                                | `theme/components/LangSwitcher.vue`                                                   |
| Home page layout or design                                      | The matching file in `theme/components/home/`                                         |
| Plugins, file types, shortcuts, install steps                   | The matching file in `theme/data/`                                                    |
| Colours, corner radius, fonts, header, search, mobile menu      | `theme/custom.css`                                                                    |
| Navigation, sidebar, SEO tags, icon links, browser theme colour | `docs/.vitepress/config.ts`                                                           |
| Favicon, app icons, web manifest                                | `docs/public/` (and the matching `<link>` lines in `config.ts`)                       |
| "Learn more" / "Next steps" pill links                          | `theme/components/LearnMore.vue` (used in the page as `<LearnMore :links="[...]" />`) |
| Copy button or "Copied" toast                                   | `theme/components/InstallTabs.vue`                                                    |
| The 404 page                                                    | `theme/components/NotFound.vue`                                                       |
| Nav highlight pill (slides between links)                       | `theme/composables/useNavPill.ts` and the "Sliding pill" block in `custom.css`        |
| Smooth scrolling feel                                           | `theme/composables/useSmoothScroll.ts` (and the Lenis block in `custom.css`)          |
| Lint rules                                                      | `eslint.config.js`                                                                    |
| What CI checks on a PR                                          | `.github/workflows/lint.yml`                                                          |
| Download or GitHub data behaviour                               | `theme/composables/useRelease.ts`, `useRepoStats.ts`, `fetchGithub.ts`                |

## Rules of thumb

- **Components** draw things, **composables** hold behaviour, **data** holds text and lists.
- Styles used by several components live in `custom.css`; styles for one component stay in its `<style scoped>`.
- Corner radius always comes from the scale in `custom.css` (`--ql-r-xs` to `--ql-r-xl`, `--ql-r-pill`), not from pixel values.
- `npm run lint` must report 0 problems before a PR; CI runs it with zero warnings allowed. It also checks `docs/.vitepress/locales/`.
- Home page shared styles are in `custom.css` section 10 and are scoped under `.ql-home`.
- **No visible text in home components.** Use `t('some.key')` (from `useT.ts`) and add the key to every `messages.json`. A language that lacks a key shows the English text, so add the English one first.
- Only the home page and the 404 page are translated. The documentation (`docs/guide`, `features`, `resources`) stays in English, and the translated nav links point to it.
