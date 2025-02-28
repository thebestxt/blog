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
        text: '关于：Memos 中文文档',
        link: 'about',
    },
    {
        text: 'Memos 是什么',
        link: 'docs',
    },
    {
        text: '安装',
        link: 'docs/install',
        items: [
            { text: '容器安装', link: 'docs/install/container-install' },
            { text: '数据库驱动', link: 'docs/install/database' },
            { text: '运行时配置', link: 'docs/install/runtime-options' },
            { text: '升级', link: 'docs/install/upgrade' },
            { text: '使用 HTTPS', link: 'docs/install/https' },
        ]
    },
    {
        text: '开始使用',
        items: [
            { text: '记录', link: 'docs/getting-started/memo' },
            { text: '标签', link: 'docs/getting-started/tags' },
            { text: '资源', link: 'docs/getting-started/resources' },
            { text: '内容语法', link: 'docs/getting-started/content-syntax' },
            { text: '捷径', link: 'docs/getting-started/shortcuts' },
        ]
    },
    {
        text: '高级配置',
        items: [
            { text: 'Cloudflare R2', link: 'docs/advanced-settings/cloudflare-r2' },
            { text: '自定义样式和脚本', link: 'docs/advanced-settings/custom-style-and-script' },
            { text: '本地存储', link: 'docs/advanced-settings/local-storage' },
            { text: '单点登录 SSO', link: 'docs/advanced-settings/sso' },
            { text: '钩子', link: 'docs/advanced-settings/webhook' },
        ]
    },
    {
        text: '安全',
        items: [
            { text: '访问令牌', link: 'docs/security/access-tokens' }
        ]
    },
    {
        text: '集成',
        items: [
            { text: 'Telegram 机器人', link: 'docs/integration/telegram-bot' }
        ]
    },
    {
        text: '贡献',
        items: [
            { text: '社区', link: 'docs/contribution/community' },
            { text: '开发', link: 'docs/contribution/development' },
            { text: '文档', link: 'docs/contribution/documentation' }
        ]
    },
    {
        text: '故障排除',
        link: 'docs/troubleshooting'
    },
    {
        text: 'API 文档',
        link: 'api/',
        target: '_blank'
    }
]

export default sidebar