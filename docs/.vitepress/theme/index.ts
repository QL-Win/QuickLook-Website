import DefaultTheme from 'vitepress/theme'
import './custom.css'

import Layout from './Layout.vue'
import { setupPageTransitions } from './transitions'

import FeatureGrid from './components/FeatureGrid.vue'
import FormatTable from './components/FormatTable.vue'
import PluginCard from './components/PluginCard.vue'
import InstallTabs from './components/InstallTabs.vue'
import ShortcutRow from './components/ShortcutRow.vue'
import StatsBanner from './components/StatsBanner.vue'
import HomeHero from './components/home/HomeHero.vue'
import ChangelogViewer from './components/ChangelogViewer.vue'
import LearnMore from './components/LearnMore.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app, router }) {
    setupPageTransitions(router)

    app.component('FeatureGrid', FeatureGrid)
    app.component('FormatTable', FormatTable)
    app.component('PluginCard', PluginCard)
    app.component('InstallTabs', InstallTabs)
    app.component('ShortcutRow', ShortcutRow)
    app.component('StatsBanner', StatsBanner)
    app.component('HomeHero', HomeHero)
    app.component('ChangelogViewer', ChangelogViewer)
    app.component('LearnMore', LearnMore)
  },
}
