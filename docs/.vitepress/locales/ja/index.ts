import type { LocaleDef } from '../types'
import messages from './messages.json'

const ja: LocaleDef = {
  code: 'ja',
  label: '日本語',
  lang: 'ja',
  hreflang: 'ja',
  ogLocale: 'ja_JP',
  title: 'QuickLook - Windows でファイルを即座にプレビュー',
  description:
    'macOS の Quick Look を Windows で。スペースキーを押すだけで、画像、動画、PDF、コードなど 300 以上の形式を即座にプレビュー。アプリを開く必要はありません。',
  messages,
  labels: {
    home: 'ホーム',
    installation: 'インストール',
    features: '機能',
    github: { repository: 'リポジトリ', releases: 'リリース', issues: 'Issues', discussions: 'ディスカッション' },
    footerMessage: 'GPL-3.0 ライセンスで公開されています。',
    langMenu: '言語を切り替え',
    appearance: '外観',
    lightMode: 'ライトテーマに切り替え',
    darkMode: 'ダークテーマに切り替え',
    menu: 'メニュー',
    backToTop: 'ページの先頭へ',
    skipToContent: '本文へスキップ',
  },
}

export default ja
