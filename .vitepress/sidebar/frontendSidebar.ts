import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '前端学习笔记',
        link: 'frontend/'
    },
    {
        text: '前端基础',
        collapsed: false,
        items: [
            { text: 'HTML、CSS、JavaScript', link: 'hcj/' }
        ]
    }
]

export default sidebar