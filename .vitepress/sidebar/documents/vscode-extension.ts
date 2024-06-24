import { DefaultTheme } from "vitepress";
import tocJson from '../../../docs/documents/vscode-extension-doc/toc.json'
console.log('tocJson', tocJson)

const toc = () => tocJson.map(v => ({
    text: v.name,
    items: v.topics.map(vv => ({
        text: vv[0],
        link: vv[1].replace('/api', '')
    }))
}))

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '← 文档站',
        link: '../'
    },
    {
        text: 'VS Code 扩展开发文档',
        link: '/index_xt'
    },
    {
        text: 'OVERVIEW',
        link: '/'
    },
    ...toc()
    // {
    //     text: 'GET STARTED',
    //     items: [
    //         {
    //             text: 'Your First Extension',
    //             link: '/get-started/your-first-extension.md'
    //         },
    //         {
    //             text: 'Extension Anatomy',
    //             link: '/get-started/extension-anatomy.md'
    //         },
    //         {
    //             text: 'Wrapping Up',
    //             link: '/get-started/wrapping-up.md'
    //         },
    //     ]
    // },
    // {
    //     text: 'EXTENSION CAPABILITIES',
    //     items: [
    //         {
    //             text: 'Overview',
    //             link: '/extension-capabilities/overview'
    //         },
    //         {
    //             text: 'Common Capabilities',
    //             link: '/extension-capabilities/common-capabilities'
    //         },
    //         {
    //             text: 'Theming',
    //             link: '/extension-capabilities/theming'
    //         },
    //         {
    //             text: 'Extending Workbench',
    //             link: '/extension-capabilities/extending-workbench'
    //         }
    //     ]
    // },
    // {
    //     text: 'EXTENSION GUIDES',
    //     items: [
    //         { link: "extension-guides/overview", text: "Overview"},
    //         { link: "extension-guides/command", text: "Command"},
    //         { link: "extension-guides/color-theme", text: "Color Theme"},
    //         { link: "extension-guides/file-icon-theme", text: "File Icon Theme"},
    //         { link: "extension-guides/product-icon-theme", text: "Product Icon Theme"},
    //         { link: "extension-guides/chat", text: "Chat"},
    //         { link: "extension-guides/language-model", text: "Language Model"},
    //         { link: "extension-guides/tree-view", text: "Tree View"},
    //         { link: "extension-guides/webview", text: "Webview"},
    //         { link: "extension-guides/notebook", text: "Notebook"},
    //         { link: "extension-guides/custom-editors", text: "Custom Editors"},
    //         { link: "extension-guides/virtual-documents", text: "Virtual Documents"},
    //         { link: "extension-guides/virtual-workspaces", text: "Virtual Workspaces"},
    //         { link: "extension-guides/web-extensions", text: "Web Extensions"},
    //         { link: "extension-guides/workspace-trust", text: "Workspace Trust"},
    //         { link: "extension-guides/task-provider", text: "Task Provider"},
    //         { link: "extension-guides/scm-provider", text: "Source Control"},
    //         { link: "extension-guides/debugger-extension", text: "Debugger Extension"},
    //         { link: "extension-guides/markdown-extension", text: "Markdown Extension"},
    //         { link: "extension-guides/testing", text: "Test Extension"},
    //         { link: "extension-guides/custom-data-extension", text: "Custom Data Extension"},
    //         { link: "extension-guides/telemetry", text: "Telemetry"}
    //     ]
    // },
    // {

    // }
]

export default sidebar