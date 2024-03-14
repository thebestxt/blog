import { defineConfig } from 'vitepress'
import frontendSidebar from './sidebar/frontendSidebar'
import archiveSidebar from './sidebar/archiveSidebar'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "XT Knowledge Library",
  description: "XT Knowledge Library",
  
  srcDir: './docs',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '前端学习笔记', link: '/frontend/frontend/', activeMatch: '/frontend/' },
      { text: '旧博客归档', link: '/archive/archive/', activeMatch: '/archive/' }
    ],

    sidebar: {
      '/frontend/': {
        base: '/frontend/',
        items: frontendSidebar,
      },
      '/archive/': {
        base: '/archive/',
        items: archiveSidebar
      }
     },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/xtzero' }
    ],
    footer: {
      message: '本站所有文章版权所有，转载请注明出处',
      copyright: 'Copyright © 2019-present xtzero'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'long',
        timeStyle: 'medium',
        timeZone: 'Asia/Shanghai',
      }
    }
  }
})
