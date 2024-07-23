import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '前端学习笔记 - 前言',
        link: 'frontend/'
    },
    { text: '动态执行 JS', link: 'chip/active_js' },
    { text: 'JS 中的引用传递', link: 'chip/pass_params' },
    { text: 'CSS 下划线动画', link: 'chip/css_dline_anim.md' },
    { text: '生成随机图片', link: 'chip/rand_img.md' },
    { text: '深度克隆/深拷贝', link: 'chip/deep_clone.md' },
    { text: '文件分片和计算哈希', link: 'chip/file_chunk_hash.md' },
    { text: '正则匹配中的 lastIndex 问题', link: 'chip/reg_bug_last_index.md' },
    {
        text: '前端基础',
        collapsed: false,
        items: [
            { text: 'HTML 基础', link: 'hcj/' },
            {
                text: 'CSS',
                collapsed: false,
                items: [
                    { text: 'CSS 基础', link: 'basecss/' },
                    { text: '元素居中', link: 'basecss/css_center' },
                ]
            },
            {
                text: 'JavaScript',
                collapsed: false,
                items: [
                    { text: 'JavaScript 基础', link: 'basejs/' },
                    { text: 'JavaScript 基础语法', link: 'basejs/base_grammer' },
                    { text: 'JavaScript 常见用途', link: 'basejs/js_usecase' },
                    { text: 'JavaScript 数组', link: 'jsarray/' }
                ]
            },
        ]
    },
    
    {
        text: 'Vue',
        collapsed: false,
        items: [
            { text: 'Vue 基础', link: 'basevue/' },
            { text: 'Vue 组件间传值', link: 'components_params/' }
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
        text: 'Webpack & Vite',
        collapsed: false,
        items: [
            { text: '一套最通用的 webpack 配置', link: 'base_webpack_config/' },
            { text: 'Vite 基础配置', link: 'base_vite/' }
        ]
    },
    {
        text: '小游戏',
        collapsed: false,
        items: [
            {
                text: 'Vue Challenges',
                collapsed: false,
                items: [
                    { text: '关于 Vue Challenges', link: 'vue_challenges/' },
                    { text: '生命周期钩子', link: 'vue_challenges/lifehook' },
                ]
            },
            {
                text: 'Flexbox Froggy',
                collapsed: false,
                items: [
                    { text: '关于：Flexbox Froggy', link: 'flexbox_froggy/' },
                    { text: '基础部分', link: 'flexbox_froggy/base.md' },
                    { text: '中等难度', link: 'flexbox_froggy/middle.md' },
                    { text: '进阶难度', link: 'flexbox_froggy/hard.md' },
                    { text: 'flexbox 属性表', link: 'flexbox_froggy/flexbox_table.md' }
                ]
            },
            {
                text: 'CSS 动画 css-animations.io',
                collapsed: false,
                items: [
                    { text: '关于：css-animations.io', link: 'css_animations/index.md' },
                    { text: 'CSS 动画 第一部分：创建动画、分配动画、播放次数、方向、延迟', link: 'css_animations/s1.md' },
                    { text: 'CSS 动画 第二部分：动画播放前后状态', link: 'css_animations/s2.md' },
                    { text: 'CSS 动画 第三部分：动画状态、时间曲线', link: 'css_animations/s3.md' },
                    { text: 'CSS 动画属性', link: 'css_animations/animations-prop.md' },
                ]
            }
        ]
    }
]

export default sidebar