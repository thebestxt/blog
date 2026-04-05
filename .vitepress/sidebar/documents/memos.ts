import { DefaultTheme } from "vitepress"

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '← 文档站',
        link: '../',
    },
    {
        text: '关于：Memos 中文文档',
        link: 'about',
    },
    {
        text: 'Documentation',
        link: 'docs',
    },
    { text: 'Getting Started', link: 'getting-started' },
    {
        text: 'Deploy',
        items: [
            { text: 'Deploy', link: 'deploy/' },
            { text: 'Binary', link: 'deploy/binary' },
            { text: 'Docker', link: 'deploy/docker' },
            { text: 'Docker Compose', link: 'deploy/docker-compose' },
            { text: 'Build From Source', link: 'deploy/development' },
            { text: 'Kubernetes', link: 'deploy/kubernetes' },
            { text: 'Reverse Proxy', link: 'deploy/reverse-proxy' },
        ]
    },
    {
        text: 'Configuration',
        items: [
            { text: 'Configuration', link: 'configuration/' },
            { text: 'Environment Variables', link: 'configuration/environment-variables' },
            { text: 'Database', link: 'configuration/database' },
            { text: 'Storage', link: 'configuration/storage' },
            { text: 'Authentication', link: 'configuration/authentication' },
            { text: 'Security', link: 'configuration/security' },
        ]
    },
    {
        text: 'Usage',
        items: [
            { text: 'Usage', link: 'usage/' },
            { text: 'Memos', link: 'usage/memos' },
            { text: 'Attachments', link: 'usage/attachments' },
            { text: 'Writing Markdown', link: 'usage/writing-markdown' },
            { text: 'Tags', link: 'usage/tags' },
            { text: 'Shortcuts', link: 'usage/shortcuts' },
            { text: 'Sharing', link: 'usage/sharing' },
            { text: 'Search & Archive', link: 'usage/search-archive' },
        ]
    },
    {
        text: 'Operations',
        items: [
            { text: 'Operations', link: 'operations/' },
            { text: 'Architecture', link: 'operations/architecture' },
            { text: 'Backup & Restore', link: 'operations/backup-restore' },
            { text: 'Performance Tuning', link: 'operations/performance-tuning' },
        ]
    },
    {
        text: 'Development',
        items: [
            { text: 'Development', link: 'development/' },
            { text: 'Setup', link: 'development/setup' },
            { text: 'Building', link: 'development/building' },
            { text: 'Testing', link: 'development/testing' },
            { text: 'Contributing', link: 'development/contributing' },
        ]
    },
    {
        text: 'Integrations',
        items: [
            { text: 'Integrations', link: 'integrations/' },
            { text: 'RSS', link: 'integrations/rss' },
            { text: 'Telegram Bot', link: 'integrations/telegram-bot' },
            { text: 'Webhooks', link: 'integrations/webhooks' },
        ]
    },
    {
        text: 'Admin',
        items: [
            { text: 'Admin', link: 'admin/' },
            { text: 'Instance Settings', link: 'admin/instance-settings' },
            { text: 'Users & Roles', link: 'admin/users-roles' },
            { text: 'Tokens', link: 'admin/tokens' },
        ]
    },
    {
        text: 'Troubleshooting',
        items: [
            { text: 'Troubleshooting', link: 'troubleshooting/' },
            { text: 'Common Issues', link: 'troubleshooting/common-issues' },
        ]
    },
    { text: 'FAQ', link: 'faq' },
]

export default sidebar