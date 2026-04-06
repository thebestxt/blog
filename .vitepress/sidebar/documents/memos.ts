import { DefaultTheme } from "vitepress"

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '← 文档站',
        link: '../',
    },
    {
        text: 'Memos 中文文档',
        link: './',
    },
    {
        text: '关于：Memos 中文文档',
        link: 'about',
    },
    {
        text: '文档导航',
        link: 'docs',
    },
    { text: '快速开始', link: 'getting-started' },
    {
        text: '部署',
        items: [
            { text: '部署', link: 'deploy/' },
            { text: '二进制', link: 'deploy/binary' },
            { text: 'Docker', link: 'deploy/docker' },
            { text: 'Docker Compose', link: 'deploy/docker-compose' },
            { text: '从源代码构建', link: 'deploy/development' },
            { text: 'K8s', link: 'deploy/kubernetes' },
            { text: '反向代理', link: 'deploy/reverse-proxy' },
        ]
    },
    {
        text: '配置',
        items: [
            { text: '配置', link: 'configuration/' },
            { text: '环境变量', link: 'configuration/environment-variables' },
            { text: '数据库', link: 'configuration/database' },
            { text: '存储', link: 'configuration/storage' },
            { text: '认证', link: 'configuration/authentication' },
            { text: '安全', link: 'configuration/security' },
        ]
    },
    {
        text: '使用',
        items: [
            { text: '使用', link: 'usage/' },
            { text: 'Memos', link: 'usage/memos' },
            { text: '附件', link: 'usage/attachments' },
            { text: '写 Markdown', link: 'usage/writing-markdown' },
            { text: '标签', link: 'usage/tags' },
            { text: '捷径', link: 'usage/shortcuts' },
            { text: '分享', link: 'usage/sharing' },
            { text: '搜索和归档', link: 'usage/search-archive' },
        ]
    },
    {
        text: '运维',
        items: [
            { text: '运维', link: 'operations/' },
            { text: '架构', link: 'operations/architecture' },
            { text: '备份和恢复', link: 'operations/backup-restore' },
            { text: '性能优化', link: 'operations/performance-tuning' },
        ]
    },
    {
        text: '开发',
        items: [
            { text: '开发', link: 'development/' },
            { text: '安装', link: 'development/setup' },
            { text: '构建', link: 'development/building' },
            { text: '测试', link: 'development/testing' },
            { text: '贡献', link: 'development/contributing' },
        ]
    },
    {
        text: '集成',
        items: [
            { text: '集成', link: 'integrations/' },
            { text: 'RSS', link: 'integrations/rss' },
            { text: 'Telegram 机器人', link: 'integrations/telegram-bot' },
            { text: '钩子', link: 'integrations/webhooks' },
        ]
    },
    {
        text: '管理',
        items: [
            { text: '管理', link: 'admin/' },
            { text: '实例设置', link: 'admin/instance-settings' },
            { text: '用户和角色', link: 'admin/users-roles' },
            { text: 'Tokens', link: 'admin/tokens' },
        ]
    },
    {
        text: '故障排查',
        items: [
            { text: '故障排查', link: 'troubleshooting/' },
            { text: '常见问题', link: 'troubleshooting/common-issues' },
        ]
    },
    { text: 'FAQ', link: 'faq' },
]

export default sidebar