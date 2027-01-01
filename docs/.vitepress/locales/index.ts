// THE LIST OF LANGUAGES. To add a language (say French, code 'fr'):
//   1. Copy the whole ja/ folder to fr/ and translate the words in its index.ts and messages.json.
//   2. Copy docs/home/ja/ to docs/home/fr/ (its index.md only holds two lines).
// config.ts, the language switcher, the sitemap and the hreflang tags all read this list, so nothing else changes.
import type { LocaleDef } from './types'
import en from './en'
import zh from './zh'
import ja from './ja'

export const locales: LocaleDef[] = [en, zh, ja] // the first one must be the root language (English)

export type { LocaleDef } from './types'
export { buildThemeConfig } from './shared'