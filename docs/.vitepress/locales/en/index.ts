import type { LocaleDef } from '../types'
import messages from './messages.json'

// English is the root language (served at /). It is also the fallback for any text a language is missing.
const en: LocaleDef = {
  code: 'en',
  root: true,
  label: 'English',
  lang: 'en-US', // the site's default <html lang>
  hreflang: 'en',
  ogLocale: 'en_US',
  title: 'QuickLook - Instant File Previews for Windows',
  description:
    'Bring macOS Quick Look to Windows. Press Space to instantly preview images, videos, PDFs, code, and 300+ file formats — no app needed.',
  messages,
}

export default en
