import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '技术学习笔记 - 前言',
        link: 'frontend/'
    },
    // {
    //     text: '面试题汇总',
    //     collapsed: false,
    //     link: 'question_summary/frontend.md',
    //     items: [
    //         { text: '关于：面试题汇总', link: 'question_summary/index.md' },
    //         { text: 'web 前端', link: 'question_summary/frontend.md' }
    //     ]
    // },
    {
        text: '零碎记录',
        collapsed: false,
        items: [
            { text: 'Vibe coding 每月记录', link: 'vibe_coding_monthly_note/index.md' },
            { text: 'macOS 上 zsh 终端启动耗时的问题和解决方法', link: 'zsh_startup_slow/index.md' },
        ]
    },
    {
        text: '基础工具',
        collapsed: false,
        items: [
            { text: 'Vim', link: 'vimlearn/vimlearn' }
        ]
    },
    {
        text: '前端核心原理',
        collapsed: false,
        items: [
            { text: '事件循环', link: 'event_loop/' },
            {
                text: '浏览器渲染原理', link: 'browser_render/',
                items: [
                    { text: '面试题', link: 'browser_render/meeting_question.md' },
                    { text: '代码', link: 'browser_render/code.md' },
                    { text: 'CSS 属性值的计算过程', link: 'browser_render/css_calc.md' },
                    { text: 'CSS 包含块', link: 'browser_render/css_include_block.md' },
                ]
            },
            {
                text: '属性描述符', link: 'property_descriptor/',

            }
        ]
    },
    // {
    //     text: 'HTML',
    //     collapsed: false,
    //     items: [
    //         { text: 'HTML 基础', link: 'hcj/' }
    //     ]
    // },
    {
        text: 'Node.js 服务端',
        collapsed: false,
        items: [
            { text: 'Egg.js 连接 MySQL8 失败问题', link: 'egg_mysql8/' },
        ]
    },
    {
        text: 'CSS',
        collapsed: false,
        items: [
            { text: '元素居中', link: 'basecss/css_center' },
            { text: 'CSS 下划线动画', link: 'css_dline_anim.md' },
            { text: 'Houdini API', link: 'houdini/' },            
            { text: '文字描边', link: 'text_shadow/' },
            { text: '图片边框', link: 'image_shadow/' },
        ]
    },
    {
        text: 'JavaScript',
        collapsed: false,
        items: [
            { text: 'JavaScript 基础', link: 'basejs/' },
            { text: 'JavaScript 基础语法', link: 'basejs/base_grammer' },
            { text: 'JavaScript 常见用途', link: 'basejs/js_usecase' },
            { text: 'JavaScript 数组', link: 'jsarray/' },
            { text: 'JS 中的引用传递', link: 'pass_params' },
            { text: '动态执行 JS', link: 'active_js' },
            { text: '正则匹配中的 lastIndex 问题', link: 'reg_bug_last_index.md' },
            { text: '文件分片和计算哈希', link: 'file_chunk_hash.md' },
            { text: '生成随机图片', link: 'rand_img.md' },
            { text: '深度克隆/深拷贝', link: 'deep_clone.md' },
            { text: '元素的尺寸', link: 'element-size.md' },
            { text: 'FLIP 动画', link: 'flip-animation.md' },
            { text: '交换两个变量的值', link: 'swap-variable.md' },
            { text: '原型链', link: 'js_prototype/' },
            { text: 'console', link: 'js_console.md' },
            { text: '判断函数是否标记了 async', link: 'async_await/' },            
            { text: 'call、apply、bind', link: 'call_apply_bind/' },            
            { text: '跨域方式', link: 'basejs/cors' },            
            { text: 'CommonJS 导出结果', link: 'commonjs/' },            
            { text: '对象转原始类型规则', link: 'object2Origin/' },            
        ]
    },
    {
        text: 'Angular 1.x',
        collapsed: false,
        items: [
            { text: 'Angular1.x 中的组件封装', link: 'angular1.6-component/' },
        ]
    },
    {
        text: 'Vue 与项目工程化',
        collapsed: false,
        items: [
            { text: 'Vue 基础', link: 'basevue/' },
            { text: '响应式', link: 'basevue/reactive' },
            { text: 'Vue v2/v3 差异', link: 'basevue/vue2diff' },
            { text: '权限控制设计', link: 'basevue/permission' },
            { text: 'webpack 优化项', link: 'basevue/webpack_optimization' },
            // { text: 'Vue 组件间传值', link: 'components_params/' },
            { text: '以窗口为单位的后台管理系统', link: 'backend_like_window.md' },
            { text: '使用 vue-loader 在 html 中引入单页面组件', link: 'vue-loader/' },
            { text: 'Angular 基础', link: 'angular/base.md' },
            { text: '记一次小程序伴随换服务器和数据库迁移的新版上线', link: 'calendar_v2_upgrade/' },
            { text: '小程序中使用 Pinia 统一加载 CDN 中的素材', link: 'mpCdnPinia/' },
            { text: '从原生小程序向 VueMini 迁移', link: 'regularMp2VueMini/' },
            { text: '使用 SVG 在前端简单作图', link: 'svg_draw/' },
            { text: '记一次小程序的生产事故和数据库迁移', link: 'calendar_v4_migration/' },
        ]
    },
    {
        text: 'Docker',
        collapsed: false,
        items: [
            { text: 'docker 跨平台打包镜像', link: 'docker/crossbuild' },
        ]
    },
    {
        text: 'Rust',
        collapsed: false,
        items: [
            { text: '猜数游戏', link: 'rust/guessing_number/' },
            { text: '变量', link: 'rust/variables/' },
            { text: '基于 Tarui 的 JsBridge', link: 'rust/tauri-jsbridge' }
        ]
    },
    {
        text: 'WebAssembly',
        collapsed: false,
        items: [
            { text: 'Vite + Vue + Web Assembly', link: 'wasm-vite/' }
        ]
    },
    // {
    //     text: 'Webpack & Vite',
    //     collapsed: false,
    //     items: [
    //         { text: '一套最通用的 webpack 配置', link: 'base_webpack_config/' },
    //         { text: 'Vite 基础配置', link: 'base_vite/' }
    //     ]
    // },
    {
        text: '小游戏',
        collapsed: false,
        items: [
            {
                text: 'Flexbox Froggy',
                collapsed: false,
                items: [
                    { text: '关于：Flexbox Froggy', link: 'flexbox_froggy/' },
                    { text: '基础部分', link: 'flexbox_froggy/base.md' },
                    { text: '中等难度', link: 'flexbox_froggy/middle.md' },
                    { text: '进阶难度', link: 'flexbox_froggy/hard.md' },
                    { text: 'flexbox 属性表', link: 'flexbox_froggy/flexbox_table.md' }
                ]
            },
            {
                text: 'CSS 动画 css-animations.io',
                collapsed: false,
                items: [
                    { text: '关于：css-animations.io', link: 'css_animations/index.md' },
                    { text: 'CSS 动画 第一部分：创建动画、分配动画、播放次数、方向、延迟', link: 'css_animations/s1.md' },
                    { text: 'CSS 动画 第二部分：动画播放前后状态', link: 'css_animations/s2.md' },
                    { text: 'CSS 动画 第三部分：动画状态、时间曲线', link: 'css_animations/s3.md' },
                    { text: 'CSS 动画属性', link: 'css_animations/animations-prop.md' },
                ]
            }
        ]
    }
]

export default sidebar