import { DefaultTheme } from "vitepress"

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '关于：文档站',
        link: './'
    },
    {
        text: '文档翻译心得',
        link: './note.md'
    },
    {
        text: '已完成',
        collapsed: false,
        items: [
            { text: 'Vue 设计模式', link: 'vue-patterns/about' },
            { text: '《C 语言入门代码书》', link: 'mos-c/about' },
            {
                text: 'Memos',
                items: [
                    { text: 'Memos 中文文档', link: 'memos/index' },
                    { text: 'Memos 中文文档 2025', link: 'memos2025/index' }
                ]
            },
        ]
    },
    {
        text: '进行中',
        collapsed: false,
        items: [
            { text: 'Inquirer 中文文档', link: 'inquirer/' },
            { text: 'JS 设计模式', link: 'vanilla-patterns/about' },
        ]
    },
    {
        text: '已搁置',
        collapsed: false,
        items: [
            { text: 'VS Code 插件开发文档', link: 'vscode-extension-doc/index_xt' },
        ]
    },
    
]

export default sidebar