import { DefaultTheme } from "vitepress"
import tocJson from '../../../docs/documents/vscode-extension-doc/toc.json'

const toc = () => tocJson.map(v => ({
    text: v.name,
    items: v.topics.map(vv => ({
        text: vv[0],
        link: vv[1].replace('/api/', '')
    }))
}))

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '← 文档站',
        link: '../',
    },
    {
        text: '关于：VS Code 插件开发文档',
        link: 'index_xt',
    },
    {
        text: '插件 API 简介',
        link: 'overview.md',
    },
    ...toc()
]

export default sidebar