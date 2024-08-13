import { DefaultTheme } from "vitepress"

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '← 文档站',
        link: '../',
    },
    {
        text: '关于：JS 设计模式',
        link: 'about',
    },
    {
        text: '简介',
        link: 'introduction.md',
    },
    {
        text: 'Design Patterns',
        items: [
            { text: 'Command Pattern', link: 'command-pattern' },
            { text: 'Factory Pattern', link: 'factory-pattern' },
            { text: 'Flyweight Pattern', link: 'flyweight-pattern' },
            { text: 'Mediator/Middleware Pattern', link: 'mediator-pattern' },
            { text: 'Mixin Pattern', link: 'mixin-pattern' },
            { text: 'Module Pattern', link: 'module-pattern' },
            { text: 'Observer Pattern', link: 'observer-pattern' },
            { text: 'Prototype Pattern', link: 'prototype-pattern' },
            { text: 'Provider Pattern', link: 'provider-pattern' },
            { text: 'Proxy Pattern', link: 'proxy-pattern' },
            { text: 'Singleton Pattern', link: 'singleton-pattern' },
            { text: 'Static Import', link: 'static-import' },
        ]
    },
    {
        text: 'Rendering Patterns',
        items: [
            { text: 'Islands Architecture', link: 'islands-architecture' },
            { text: 'Introduction', link: 'rendering-patterns' },
            { text: 'Animating View Transitions', link: 'view-transitions' },
        ]
    },
    {
        text: 'Performance Patterns',
        items: [
            { text: 'Bundle Splitting', link: 'bundle-splitting' },
            { text: 'Compressing JavaScript', link: 'compressing' },
            { text: 'Dynamic Import', link: 'dynamic-import' },
            { text: 'Import On Interaction', link: 'import-on-interaction' },
            { text: 'Import On Visibility', link: 'import-on-visibility' },
            { text: 'Optimize your loading sequence', link: 'loading-sequence' },
            { text: 'Prefetch', link: 'prefetch' },
            { text: 'Preload', link: 'preload' },
            { text: 'PRPL Pattern', link: 'prpl' },
            { text: 'Optimize loading third-parties', link: 'third-party' },
            { text: 'Tree Shaking', link: 'tree-shaking' },
            { text: 'List Virtualization', link: 'virtual-lists' },
        ]
    }
]

export default sidebar