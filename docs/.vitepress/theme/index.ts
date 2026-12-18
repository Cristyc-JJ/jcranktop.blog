import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'

import GlobalLayout from './components/GlobalLayout.vue'
import HomeHeaderBar from './components/HomeHeaderBar.vue'
import EdgeNovaSpotlight from './components/EdgeNovaSpotlight.vue'
import TopRankingList from './components/TopRankingList.vue'
import BrandDatabase from './components/BrandDatabase.vue'
import PackageComparison from './components/PackageComparison.vue'
import BrandDetailView from './components/BrandDetailView.vue'

export default {
  extends: DefaultTheme,
  Layout: GlobalLayout,
  enhanceApp({ app }) {
    app.component('HomeHeaderBar', HomeHeaderBar)
    app.component('EdgeNovaSpotlight', EdgeNovaSpotlight)
    app.component('TopRankingList', TopRankingList)
    app.component('BrandDatabase', BrandDatabase)
    app.component('PackageComparison', PackageComparison)
    app.component('BrandDetailView', BrandDetailView)
  },
} satisfies Theme
