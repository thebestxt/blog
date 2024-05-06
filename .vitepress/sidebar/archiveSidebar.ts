import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '旧博客归档',
        link: '/archive/',
        collapsed: false,
        items: [
            {
                text: '关于：旧博客归档',
                link: 'about/'
            },
            {
                text: '在 egg.js 中内置一个 vite+vue3 项目 并完美支持开发模式和生产部署',
                link: 'egg_mix_vue3/'
            },
            {
                text: 'Editor.md + 七牛云 实现在文本框粘贴图片上传到七牛云，并实时更新上传进度到文本框',
                link: 'editor_qiniu/'
            },
            {
                text: '标签引入 Vue 的情况下，递归调用自定义组件',
                link: 'loop_vue_component/'
            },
            {
                text: '使用 docker-compose 部署一个 egg.js 应用',
                link: 'docker_eggjs/'
            },
            {
                text: '使用 docker 迁移 mysql 数据库',
                link: 'docker_migrate_mysql/'
            },
            {
                text: 'centos7 安装 php7.4 提示 No package \'openssl\' found',
                link: 'centos_php_bug/'
            },
            {
                text: '搭建一整套服务器',
                link: 'build_server/'
            },
            {
                text: '将家里的电脑当成服务器放到公网并允许域名访问',
                link: 'home_server/'
            },
            {
                text: '我们做了一个领养平台',
                link: 'we_did_cat/'
            },
            {
                text: '使用自定义指令完成页面间保留状态',
                link: 'v-stateful/'
            },
            {
                text: 'StatefulVue - 保存状态的自定义指令',
                link: 'stateful_vue/'
            },
            {
                text: 'charles 在线破解',
                link: 'charles_fuck/'
            },
            {
                text: '小程序中使用组件和插槽',
                link: 'slot_in_mp/'
            },
            {
                text: '在 easyswoole 里内置文档',
                link: 'swooledoc/'
            },
            {
                text: 'Effie - 一款简约、冷静、优雅的写作app',
                link: 'effie/'
            },
            {
                text: 'vue 中监听 store 中值的变化',
                link: 'vue_watch_store/'
            },
            {
                text: '整一波 ts',
                link: 'tslearn/'
            },
            {
                text: '做一个博客系统',
                link: 'hikari1/'
            },
            {
                text: 'iOS14 搭配快捷指令在手机上写 hexo 博客',
                link: 'ios14_hexo/'
            },
            {
                text: '搭建 jenkins 配合 gitee 实现自动部署',
                link: 'jenkinsci/'
            },
            {
                text: '跟 ci/cd 纠缠的日子',
                link: 'cicd/'
            },
            {
                text: 'CentOS7 安装 Gitlab 和 Runner',
                link: 'centos_runner/'
            },
            {
                text: '一个充满炫酷黑科技的外挂网站',
                link: 'cheet_dxever/'
            },
            {
                text: '做一个在线明信片',
                link: 'online_postcard/'
            },
            {
                text: 'MacbookPro 安装 Windows 时出现无法更新计算机的启动配置',
                link: 'macwindows/'
            },
            {
                text: '设置 hosts 让 github 飞上天',
                link: 'github_hosts/'
            },
            {
                text: '使用 shell 脚本注册一万个用户',
                link: 'shell1wuser/'
            },
            {
                text: '内网搭建yapi接口管理平台',
                link: 'yapi/'
            },
            {
                text: '如果你有了一个域名…',
                link: 'ifyouhavedomain/'
            },
            {
                text: '给一个 Promise 套壳',
                link: 'promise/'
            },
            {
                text: 'composer 使用阿里云源',
                link: 'composeraliyun/'
            },
            {
                text: '求求你了学一学 markdown 吧',
                link: 'mdplease/'
            },
            {
                text: '从头搭建一个个人博客',
                link: 'buildblog/'
            },
            {
                text: '让 git push 之后服务器能自动更新代码',
                link: 'autopush/'
            },
            {
                text: 'MIX3，真香',
                link: 'mix3good/'
            },
            {
                text: '使用原生 js 上传文件',
                link: 'jsupload/'
            },
            {
                text: '一行代码写一个接口',
                link: 'onelineapi/'
            },
            {
                text: '小程序开发的用户认证机制',
                link: 'mpuser/'
            },
            {
                text: '小程序开发 - 只能使用 https 接口的解决方法',
                link: 'mphttps/'
            },
            {
                text: '有哪些诡异的 php 代码风格',
                link: 'surprisephp/'
            },
            {
                text: '如何只用一千块钱开发一个像淘宝一样的网站',
                link: 'maketb/'
            },
            {
                text: 'XSS 跨站攻击六则',
                link: 'xss6/'
            },
            {
                text: 'PHP 中使用回调函数（callback function）实现业务逻辑',
                link: 'phpcb/'
            }
        ]
    },
]

export default sidebar