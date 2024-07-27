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
        text: '介绍',
        link: 'introduction.md',
    },
    {
        text: 'Design Patterns',
        items: [
            { text: 'Components', 'link': 'components.md' },
            { text: 'Composables', 'link': 'composables.md' },
            { text: 'Container/Presentational Pattern', 'link': 'container_presentational_pattern.md' },
            { text: 'Data Provider Pattern', 'link': 'data_provider_pattern.md' },
            { text: 'Dynamic Components', 'link': 'dynamic_components.md' },
            { text: 'Provide/Inject', 'link': 'provide_inject.md' },
            { text: '&lt;script setup&gt;', 'link': 'script-setup.md' },
            { text: 'State Management', 'link': 'state_management.md' },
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