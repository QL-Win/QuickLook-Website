<div align="center">

<img src="docs/public/favicon.webp" width="90" alt="QuickLook Logo" />

# QuickLook Docs

**Official homepage and documentation for QuickLook — macOS Quick Look for Windows.**

<br/>

[![Live Site](https://img.shields.io/badge/🌐%20Live%20Site-quicklook.fluenteam.app-2563eb?style=for-the-badge&logoColor=white)](https://quicklook.fluenteam.app)

<br/>

[![VitePress](https://img.shields.io/badge/VitePress-1.6-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitepress.dev)
[![Vue](https://img.shields.io/badge/Vue-3-42b883?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare%20Pages-Deployed-f38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com)
[![License](https://img.shields.io/badge/License-GPL--3.0-22c55e?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](https://github.com/QL-Win/QuickLook?tab=GPL-3.0-1-ov-file)

</div>

---

## ✨ What's inside

- A glass-style home page with a live Space-key demo of QuickLook
- Guides, feature pages and a plugin gallery
- Live GitHub data: latest release, stars, forks and a changelog
- Download buttons that fetch the latest `.exe` installer
- Light and dark themes with a spreading-ring switch animation
- Smooth page transitions and inertia scrolling (Lenis) on every page
- A one-click copy button with a toast on the install commands
- A custom 404 page, a full icon set and a web app manifest
- A layout that works from phone to desktop
- A **multi-language home page** with a globe language switcher (the docs stay in English)

---

## 🚀 Getting Started

You need **Node.js 20.19 or newer** (the toolchain, ESLint 10, requires it). Node 24 or the current LTS is recommended; the CI check runs on Node 26.

```bash
# Install dependencies
npm install

# Start the dev server (hot reload)
npm run docs:dev

# Build for production
npm run docs:build

# Preview the production build
npm run docs:preview

# Check the code with ESLint (must report 0 problems)
npm run lint
```

---

## 📁 Project layout

The full map of every folder and file is in **[file-structure.md](file-structure.md)**.

In short: docs page text is in `docs/*.md`, home page text is in `docs/.vitepress/locales/`, the design is in `docs/.vitepress/theme/`, and the site settings are in `docs/.vitepress/config.ts`.

---

## 🌍 Languages

The home page comes in several languages. English is the default and lives at `/`; every other language has its own address (`/<code>/`, for example `/zh/`), so search engines can index each one. The list of languages is in `docs/.vitepress/locales/index.ts`, and each language has a folder next to it.

Only the home page and the 404 page are translated; the documentation pages stay in English. Want to fix a translation or add a language? See **[Translating the site](CONTRIBUTING.md#-translating-the-site)** in CONTRIBUTING.md.

---

## ✅ Quality checks

Every pull request runs the **Lint and build** workflow (`.github/workflows/lint.yml`). It runs `npm run lint` with zero warnings allowed, then `npm run docs:build`. Run both yourself before you push:

```bash
npm run lint
npm run docs:build
```

It shows a ✅ or ❌ on the PR with logs. It does not create a preview link; that comes from the hosting provider.

---

## 🛠️ Tech Stack

|                                                                                        | Tool                                                               | Purpose                                            |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------- |
| <img src="https://vitepress.dev/vitepress-logo-mini.svg" width="20"/>                  | [VitePress](https://vitepress.dev)                                 | Static site generator                              |
| <img src="https://vuejs.org/logo.svg" width="20"/>                                     | [Vue 3](https://vuejs.org)                                         | Component framework                                |
| <img src="https://tailwindcss.com/favicons/favicon-32x32.png" width="20"/>             | [Tailwind CSS v4](https://tailwindcss.com)                         | Utility-first CSS                                  |
| <img src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" width="20"/> | [Geist](https://fonts.google.com/specimen/Geist)                   | UI font                                            |
| <img src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" width="20"/> | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | Code font                                          |
| 🔍                                                                                     | [ESLint](https://eslint.org)                                       | Code checks (`npm run lint`, also run on every PR) |
| ☁️                                                                                     | [Cloudflare Pages](https://pages.cloudflare.com)                   | Hosting & deployment                               |

---

## 🤝 Contributing

Contributions are welcome! Read **[CONTRIBUTING.md](CONTRIBUTING.md)** first, then use the right issue template:

| Type               | Link                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------- |
| 🐛 Bug report      | [Report a bug](https://github.com/QL-Win/QuickLook-Website/issues/new?template=bug_report.md)                 |
| 💡 Feature request | [Request a feature](https://github.com/QL-Win/QuickLook-Website/issues/new?template=feature_request.md)       |
| 🎨 UI improvement  | [Suggest a UI improvement](https://github.com/QL-Win/QuickLook-Website/issues/new?template=ui_improvement.md) |
| 🌍 Translation     | [Fix or add a translation](https://github.com/QL-Win/QuickLook-Website/issues/new?template=translation.md)    |
