import VsCodeEstension from './vscode-extension'

export default {
    '/documents/': {
        base: '/documents/',
        items: [
            {
                text: '文档导航',
                link: ''
            },
            {
                text: 'VS Code 扩展开发文档',
                link: '/vscode-extension-doc/'
            }
        ]
    },
    '/documents/vscode-extension-doc/': {
        base: '/documents/vscode-extension-doc/',
        items: VsCodeEstension
    }
}