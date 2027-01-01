import type { LocaleDef } from '../types'
import messages from './messages.json'

const zh: LocaleDef = {
  code: 'zh',
  label: '简体中文',
  lang: 'zh-Hans',
  hreflang: 'zh-Hans',
  ogLocale: 'zh_CN',
  title: 'QuickLook - Windows 即时文件预览',
  description:
    '把 macOS 的 Quick Look 带到 Windows。按下空格键，即可即时预览图片、视频、PDF、代码等 300+ 种文件格式——无需打开应用。',
  messages,
  labels: {
    home: '首页',
    installation: '安装',
    features: '功能',
    github: { repository: '仓库', releases: '发布', issues: '问题', discussions: '讨论' },
    footerMessage: '基于 GPL-3.0 许可证发布。',
    langMenu: '切换语言',
    appearance: '外观',
    lightMode: '切换到浅色模式',
    darkMode: '切换到深色模式',
    menu: '菜单',
    backToTop: '回到顶部',
    skipToContent: '跳到正文',
  },
}

export default zh
