import { defineConfig } from 'vitepress'
import type { DefaultTheme } from 'vitepress'

function handbook(zh = false): DefaultTheme.Config {
  const base = zh ? '/zh/' : '/'
  const link = (path: string, en: string, cn: string) => ({ text: zh ? cn : en, link: base + path })
  return {
    sidebar: [
      { text: zh ? '手册' : 'Handbook', items: [
        link('', 'Getting started', '快速入门'),
        link('build', 'Build from source', '从源码编译')
      ] },
      { text: zh ? '使用指南' : 'Guides', collapsed: false, items: [
        { text: 'BotController', collapsed: false, items: [
          link('controller/', 'Installation', '安装'),
          link('controller/recording', 'Recording and replay', '录制与回放'),
          link('controller/examples', 'Example', '示例')] },
        { text: 'BotHider', collapsed: false, items: [
          link('hider/', 'Installation', '安装'),
          link('hider/identity', 'Avatars and API', '头像与 API'),
          link('hider/examples', 'Example', '示例')] },
        { text: 'BotVision', collapsed: false, items: [
          link('vision/', 'Installation', '安装'),
          link('vision/smoke', 'Smoke queries', '烟雾查询'),
          link('vision/examples', 'Example', '示例')] }
      ] },
      { text: zh ? 'API 参考' : 'API reference', link: base + 'api/' }
    ],
    sidebarMenuLabel: zh ? '插件目录' : 'Contents',
    langMenuLabel: zh ? '切换语言' : 'Change language',
    darkModeSwitchLabel: zh ? '外观' : 'Appearance',
    docFooter: zh ? { prev: '上一页', next: '下一页' } : { prev: 'Previous', next: 'Next' },
    outline: { label: zh ? '本页目录' : 'On this page' }
  }
}

const siteBase = `${process.env.PAGES_BASE_PATH || ''}/`

export default defineConfig({
  base: siteBase,
  title: 'CS2 Bot Docs',
  description: 'Server plugin guides for BotController, BotHider, and BotVision.',
  lang: 'en',
  appearance: 'dark',
  locales: {
    root: { label: 'English', lang: 'en', themeConfig: handbook() },
    zh: { label: '简体中文', lang: 'zh-CN', description: 'BotController、BotHider 和 BotVision 的服务器插件手册。', themeConfig: handbook(true) }
  },
  head: [['script', {}, "document.documentElement.classList.add('flash-theme-dark')"], ['link', { rel: 'icon', href: `${siteBase}mark.svg` }]],
  themeConfig: {
    logo: '/mark.svg',
    aside: false,
    i18nRouting: true,
    search: { provider: 'local', options: { locales: { zh: { translations: {
      button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
      modal: { noResultsText: '未找到结果', resetButtonTitle: '清除搜索', backButtonTitle: '关闭搜索', displayDetails: '显示详情',
        footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
    } } } } }
  }
})
