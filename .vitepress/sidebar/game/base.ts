import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '关于：XT 的游戏房',
        link: 'about',
    },
    {
        text: '我的游戏设备',
        link: 'devices',
    },
    {
        text: '我的游戏历程',
        link: 'history',
        rel: 'divide_bottom'
    },
    // {
    //     text: '云顶之弈图鉴',
    //     link: 'tft/main'
    // },
    {
        text: '茶杯头 Cuphead Wiki',
        link: 'cuphead/index/'
    },
    {
        text: '游戏 ROM 收藏',
        link: 'gamerom/'
    },
    {
        text: '黑神话悟空 全图鉴',
        link: 'wukong/'
    },
    {
        text: '魂斗罗：铁血兵团',
        link: 'contra_the_hard_corps/guide'
    },
    // {
    //     text: '如我所书',
    //     link: 'sr/mybook/'
    // },
]

export default sidebar