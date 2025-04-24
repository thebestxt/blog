import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    { text: '← 返回游戏房', link: '../about' },
    {
        text: '首页',
        link: 'main',
    },
    {
        text: '羁绊',
        link: 'synergy',
    },
    {
        text: '弈子',
        link: 'chess',
    },
    {
        text: '装备',
        link: 'equip'
    }
]

export default sidebar