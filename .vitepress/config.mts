import { defineConfig } from 'vitepress'

import sidebarConfig from './sidebar'
import searchConfig from './configs/search.mts'
import navConfig from './configs/nav.mts'
import footerConfig from './configs/footer.mts'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "TheBestXT.cc",
  description: "thebestxt.cc",
  
  head: [
    [
      'meta',
      { name: "google-adsense-account", content: "ca-pub-7124326063252530" }
    ]
  ],
  srcDir: './docs',
  markdown: {
    math: true,
    lineNumbers: true,
    image: {
      lazyLoading: true
    }
  },
  ignoreDeadLinks: true,
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: navConfig,

    sidebar: sidebarConfig,
    socialLinks: [
      // { icon: 'github', link: 'https://github.com/xtzero' }
    ],
    footer: footerConfig,
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'long',
        timeStyle: 'medium',
        timeZone: 'Asia/Shanghai',
      }
    },
    search: searchConfig,
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    outline: {
      label: '本页目录'
    },
    docFooter: {
      prev: false,
      next: false
    }
  }
})
