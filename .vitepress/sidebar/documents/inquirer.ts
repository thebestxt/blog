import { DefaultTheme } from "vitepress"

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '← 文档站',
        link: '../',
    },
    {
        text: '首页',
        link: 'index',
    },
    {
        text: '关于：Inquirer 中文文档',
        link: 'about',
    },
    {
        text: 'Inquirer 中文文档',
        link: 'main',
    },
    {
        text: '快速开始',
        items: [
            { text: '安装', link: 'main.md#installation' },
            { text: '使用 Inquirer', link: 'main.md#usage' },
            { text: '输入方式', link: 'main.md#prompts' },
            { text: '创建你的输入提示', link: 'main.md#create-your-own-prompts' },
            { text: 'API 文档', link: 'core.md' },
            { text: '测试', link: 'testing.md' },
        ]
    },
    {
        text: '输入方式',
        items: [
            { text: 'Input', link: 'input.md' },
            { text: 'Select', link: 'select.md' },
            { text: 'Checkbox', link: 'checkbox.md' },
            { text: 'Confirm', link: 'confirm.md' },
            { text: 'Search', link: 'search.md' },
            { text: 'Password', link: 'password.md' },
            { text: 'Expand', link: 'expand.md' },
            { text: 'Editor', link: 'editor.md' },
            { text: 'Number', link: 'number.md' },
            { text: 'Raw List', link: 'rawlist.md' },
        ]
    }
]

export default sidebar