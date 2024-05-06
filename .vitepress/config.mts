import { defineConfig } from 'vitepress'

import frontendSidebar from './sidebar/frontendSidebar'
import archiveSidebar from './sidebar/archiveSidebar'
import meetingSidebar from './sidebar/meetingSidebar'
import photoSidebar from './sidebar/photoSidebar'
import zSidebar from './sidebar/zSidebar'

import searchConfig from './configs/search.mts'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Thebestxt.cc",
  description: "thebestxt.cc",
  
  srcDir: './docs',
  markdown: {
    math: true
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      {
        text: '文章分类',
        items: [
          { text: '前端学习笔记', link: '/frontend/frontend/', activeMatch: '/frontend/' },
          { text: '面试笔记', link: '/meeting/meeting/', activeMatch: '/meeting/' },
          { text: '摄影学习', link: '/photo/photo/', activeMatch: '/photo/' },
        ]
      },
      // { text: '生活博客', link: '/z/about', activeMatch: '/z/' },
      { text: '旧博客归档', link: '/archive/', activeMatch: '/archive/' },
      { text: '关于', link: '/pages/about', activeMatch: '/pages/about' }
    ],

    sidebar: {
      '/frontend/': {
        base: '/frontend/',
        items: frontendSidebar,
      },
      '/archive/': {
        base: '/archive/',
        items: archiveSidebar
      },
      '/meeting/': {
        base: '/meeting/',
        items: meetingSidebar
      },
      '/photo/': {
        base: '/photo/',
        items: photoSidebar
      },
      '/z/': {
        base: '/z/',
        items: zSidebar
      }
     },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/xtzero' }
    ],
    footer: {
      message: '本站所有文章版权所有，转载请注明出处',
      copyright: 'Copyright © 2019-present xt'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'long',
        timeStyle: 'medium',
        timeZone: 'Asia/Shanghai',
      }
    },
    search: searchConfig
  }
})
