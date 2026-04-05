import Base from './base'
import VsCodeEstension from './vscode-extension'
import VuePartterns from './vue-patterns'
import VanillaPatterns from './vanilla-pattern'
import MosC from './mos-c'
import Memos2025 from './memos2025'
import Memos from './memos'
import Inquirer from './inquirer'

export default {
    '/documents/': {
        base: '/documents/',
        items: [ ...Base ]
    },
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
    },
    '/documents/mos-c/': {
        base: '/documents/mos-c/',
        items: [ ...MosC ]
    },
    '/documents/memos/': {
        base: '/documents/memos/',
        items: [ ...Memos ]
    },
    '/documents/memos2025/': {
        base: '/documents/memos2025/',
        items: [ ...Memos2025 ]
    },
    '/documents/inquirer/': {
        base: '/documents/inquirer/',
        items: [ ...Inquirer ]
    }
    // 再有其他文档，在这更新一个前缀url，把所有下属的目录都放在其它文件中，导入到这里
}