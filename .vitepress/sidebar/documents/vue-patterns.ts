import { DefaultTheme } from "vitepress"

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '← 文档站',
        link: '../',
    },
    {
        text: '关于：Vue 设计模式',
        link: 'about',
    },
    {
        text: '简介',
        link: 'introduction.md',
    },
    {
        text: '设计模式',
        items: [
            { text: '组件', 'link': 'components.md' },
            { text: '组合式函数', 'link': 'composables.md' },
            { text: 'Container/Presentational Pattern', 'link': 'container-presentational-pattern.md' },
            { text: 'Data Provider Pattern', 'link': 'data-provider-pattern.md' },
            { text: 'Dynamic Components', 'link': 'dynamic_components.md' },
            { text: 'Provide/Inject', 'link': 'provide-inject.md' },
            { text: '&lt;script setup&gt;', 'link': 'script-setup.md' },
            { text: 'State Management', 'link': 'state-management.md' },
        ]
    },
    {
        text: 'Rendering Patterns',
        items: [
            { text: 'Render functions', link: 'render-functions.md' },
            { text: 'Renderless components', link: 'renderless-components.md' },
        ]
    },
    {
        text: 'Performance Patterns',
        items: [
            { text: 'Async Components', link: 'async-components.md' }
        ]
    }
]

export default sidebar