import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import RailSearch from './RailSearch.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'sidebar-nav-after': () => h(RailSearch) })
}
