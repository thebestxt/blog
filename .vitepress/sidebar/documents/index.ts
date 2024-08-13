import VsCodeEstension from './vscode-extension'
import VuePartterns from './vue-patterns'
import VanillaPatterns from './vanilla-pattern'

export default {
    '/documents/vscode-extension-doc/': {
        base: '/documents/vscode-extension-doc/',
        items: [ ...VsCodeEstension ]
    },
    '/documents/vue-patterns/': {
        base: '/documents/vue-patterns/',
        items: [ ...VuePartterns ]
    },
    '/documents/vanilla-patterns/': {
        base: '/documents/vanilla-patterns/',
        items: [ ...VanillaPatterns ]
    }
    // 再有其他文档，在这更新一个前缀url，把所有下属的目录都放在其它文件中，导入到这里
}