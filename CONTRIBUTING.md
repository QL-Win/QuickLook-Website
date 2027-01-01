# Contributing to QuickLook Docs

Thank you for your interest in contributing! This guide will help you get started.

---

## 📋 Table of Contents

- [Getting Started](#-getting-started)
- [Development Setup](#-development-setup)
- [Where to Make Changes](#-where-to-make-changes)
- [Translating the Site](#-translating-the-site)
- [Before You Open a Pull Request](#-before-you-open-a-pull-request)
- [Submitting a Pull Request](#-submitting-a-pull-request)
- [Issue Templates](#-issue-templates)
- [Code Style](#-code-style)

---

## 🚀 Getting Started

1. **Fork** the repository
2. **Clone** your fork
   ```bash
   git clone https://github.com/YOUR_USERNAME/QuickLook-Website.git
   cd QuickLook-Website
   ```
3. **Install** dependencies
   ```bash
   npm install
   ```
4. **Start** the dev server
   ```bash
   npm run docs:dev
   ```

---

## 🛠️ Development Setup

| Requirement | Version                                       |
| ----------- | --------------------------------------------- |
| Node.js     | 20.19 or higher (24+ recommended; CI uses 26) |
| npm         | 9.x or higher                                 |

The site runs on **VitePress 1.6** + **Vue 3** + **Tailwind CSS v4**. Hot reload is on while the dev server runs. Code is checked with **ESLint** (no Prettier).

New to the project? Read [file-structure.md](file-structure.md) first. It explains every folder and has a "Where do I change…" table.

---

## ✏️ Where to Make Changes

| You want to change                                                    | Edit                                                                            |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Text on a docs page                                                   | The `.md` files in `docs/guide`, `docs/features`, `docs/resources`              |
| Home page text (headline, feature cards, steps, buttons, 404 page)    | `docs/.vitepress/locales/<language>/messages.json`                              |
| A translation, or a new language                                      | `docs/.vitepress/locales/` (see [Translating the Site](#-translating-the-site)) |
| Language switcher (the globe button)                                  | `docs/.vitepress/theme/components/LangSwitcher.vue`                             |
| Lists: plugins, file types, shortcuts, install steps, home page lists | `docs/.vitepress/theme/data/`                                                   |
| How something looks or is laid out                                    | `docs/.vitepress/theme/components/` (home page: `components/home/`)             |
| Behaviour (keys, scrolling, smooth scroll, GitHub data)               | `docs/.vitepress/theme/composables/`                                            |
| Colours, radius, fonts, header, search, mobile menu                   | `docs/.vitepress/theme/custom.css`                                              |
| Navigation, sidebar, SEO, icons, browser theme colour                 | `docs/.vitepress/config.ts`                                                     |
| Favicons, app icons, web manifest                                     | `docs/public/`                                                                  |
| The 404 page                                                          | `docs/.vitepress/theme/components/NotFound.vue`                                 |
| Lint rules                                                            | `eslint.config.js`                                                              |

Please keep changes focused — one fix or feature per PR.

---

## 🌍 Translating the Site

The home page and the 404 page are translated; English is the default (`/`) and every other language lives at `/<code>/`. The list of languages is `docs/.vitepress/locales/index.ts`. The documentation pages stay in English. All the text is in JSON files, so translating needs no coding.

### Fix or improve a translation

1. Open the language's file: `docs/.vitepress/locales/<code>/messages.json`.
2. Each line is `"key": "text"`. Change only the text on the right; never rename a key.
3. Words in `{curly braces}` (such as `{tag}`) are filled in by the site. Keep them as they are.
4. The nav, footer and page title of a language are in `locales/<language>/index.ts`.
5. Run `npm run docs:dev` and look at that language's home page (`/<code>/`). Check the phone width too, because translated text can be longer.

A key that is missing from a language falls back to the English text, so an unfinished translation never shows a blank. An empty value (`""`) is different: it shows nothing on purpose.

### Add a new language

Example for French (`fr`):

1. Copy the folder of any translated language (any folder in `docs/.vitepress/locales/` except `en/`) to `docs/.vitepress/locales/fr/`.
2. In `fr/index.ts`, change `code`, `label` (the language's own name, for example `Français`), `lang`, `hreflang`, `ogLocale`, the page `title` and `description`, and the nav words in `labels`.
3. Translate `fr/messages.json`.
4. Copy the folder `docs/home/<code>/` of the language you copied to `docs/home/fr/`. Its `index.md` only holds two lines and needs no change.
5. Register it in `docs/.vitepress/locales/index.ts`: add `import fr from './fr'` and put `fr` in the `locales` list.

Nothing else changes. The language switcher, the sitemap, the canonical and `hreflang` tags and the share-card text are all built from that list. Run `npm run docs:build` and check that `/fr/` works.

### Adding new text to the home page

Never write visible text directly in a component. Use `t('section.key')` and add the key to **every** `messages.json`, English first. Example: `{{ t('cta.heading') }}`.

Please mark machine-made or unsure translations in your PR so a native speaker can review them.

---

## ✅ Before You Open a Pull Request

1. Run the linter. It must report **0 problems**, because CI fails on warnings too
   ```bash
   npm run lint
   ```
2. Build the site and make sure it finishes without errors
   ```bash
   npm run docs:build
   ```
3. Look at your change in the preview
   ```bash
   npm run docs:preview
   ```
4. Check **light and dark** themes, and a **phone-width** window (about 390px wide)
   - If you changed text or the layout of the home page, also open the home page of each language (`/<code>/`), and try the language switcher
5. If you touched animations, check that the page still works with "reduce motion" turned on in your system settings

When you open the PR, the **Lint and build** check runs the same lint and build steps (`.github/workflows/lint.yml`). A red ❌ means one of them failed; open its logs to see which.

---

## 📬 Submitting a Pull Request

1. Create a new branch from `main`
   ```bash
   git checkout -b fix/your-fix-name
   ```
2. Make your changes and commit
   ```bash
   git add .
   git commit -m "fix: describe your change"
   ```
3. Push to your fork
   ```bash
   git push origin fix/your-fix-name
   ```
4. Open a Pull Request against `main` and fill in the PR template

---

## 🐛 Issue Templates

Use the appropriate template when opening an issue:

| Type               | Template                                                                                                 |
| ------------------ | -------------------------------------------------------------------------------------------------------- |
| 🐛 Bug report      | [bug_report.md](https://github.com/QL-Win/QuickLook-Website/issues/new?template=bug_report.md)           |
| 💡 Feature request | [feature_request.md](https://github.com/QL-Win/QuickLook-Website/issues/new?template=feature_request.md) |
| 🎨 UI improvement  | [ui_improvement.md](https://github.com/QL-Win/QuickLook-Website/issues/new?template=ui_improvement.md)   |
| 🌍 Translation     | [translation.md](https://github.com/QL-Win/QuickLook-Website/issues/new?template=translation.md)         |

---

## 🎨 Code Style

- Use the VitePress and `--ql-*` CSS variables from `custom.css` instead of hardcoded colours
- Use the radius scale instead of pixel values: `--ql-r-xs` (6px), `--ql-r-sm` (10px), `--ql-r-md` (14px), `--ql-r-lg` (20px), `--ql-r-xl` (28px), `--ql-r-pill`. For a rounded box inside another one, use the outer radius minus the padding between them
- For glass blur, use the `--ql-blur` variable and write `-webkit-backdrop-filter: var(--ql-blur)` before `backdrop-filter: var(--ql-blur)`. The production minifier drops a plain `backdrop-filter`, and Safari needs the prefixed one
- Do not name a custom class `ring`: Tailwind already has a `.ring` utility and it will draw an outline. Prefix your own names (for example `t-ring`)
- Scrolling is smoothed site-wide by Lenis. A box that scrolls on its own (a menu, a code block) needs the `data-lenis-prevent` attribute, or it will not scroll with the wheel
- Avoid `any` in TypeScript. Write the real type (see `theme/types.ts` for shared ones). Lint treats warnings as failures
- Unused variables are warned about; start a name with `_` if it is unused on purpose
- Keep each `.vue` file small. Put long lists in `data/` and logic in `composables/`
- One component, one job. A page section gets its own file
- Styles used by one component go in its `<style scoped>`; styles shared by several go in `custom.css`
- Never hardcode visible text in a home page component: use `t('key')` and add the key to every language's `messages.json`
- Use `onMounted` for any browser API (`document`, `window`), because pages are rendered on the server first
- Respect "reduce motion": new animations must not break the page without them
- Commit messages follow the format `type: short description`
  - `feat:` new feature
  - `fix:` bug fix
  - `style:` CSS/design changes
  - `docs:` content or README changes
  - `i18n:` translations and language support
  - `refactor:` code restructure
