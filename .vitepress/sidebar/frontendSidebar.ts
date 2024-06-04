import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '前端学习笔记 - 前言',
        link: 'frontend/'
    },
    {
        text: '前端基础',
        collapsed: false,
        items: [
            { text: 'HTML、CSS、JavaScript', link: 'hcj/' }
        ]
    },
    {
        text: 'CSS',
        collapsed: false,
        items: [
            { text: 'CSS 基础', link: 'basecss/' }
        ]
    },
    {
        text: 'JavaScript',
        collapsed: false,
        items: [
            { text: 'JS 基础', link: 'basejs/' },
            { text: 'JS 数组', link: 'jsarray/' }
        ]
    },
    {
        text: 'Vue',
        collapsed: false,
        items: [
            { text: 'Vue 基础 go through', link: 'basevue/' }
        ]
    },
    {
        text: 'TypeScript',
        collapsed: false,
        items: [
            { text: 'TS 基础语法', link: 'basets/' }
        ]
    },
    {
        text: 'Webpack',
        collapsed: false,
        items: [
            { text: '一套最通用的 webpack 配置', link: 'base_webpack_config/' }
        ]
    },
    {
        text: 'Vite',
        collapsed: false,
        items: [
            { text: 'Vite 基础配置', link: 'base_vite/' }
        ]
    },
    {
        text: 'Vue Challenges',
        collapsed: false,
        items: [
            { text: '关于 Vue Challenges', link: 'vue_challenges/' },
            { text: '生命周期钩子', link: 'vue_challenges/lifehook' },

        ]
    }
]

export default sidebar