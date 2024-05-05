import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '摄影学习',
        link: 'photo/'
    },
    {
        text: 'M 档入门',
        link: 'm-gear/'
    },
    {
        text: '【B站 泰罗】如何调整相机参数',
        link: 'arguments/'
    },
    {
        text: '构图',
        collapsed: false,
        items: [
            {
                text: '1. 三个构图思路',
                link: 'struct/1/'
            },
            {
                text: '2. 【B站 泰罗】学习构图的底层方法论',
                link: 'struct/2/'
            }
        ]
    },
    {
        text: 'EOS R10 的照片风格预设',
        link: 'pf2share/'
    }
]

export default sidebar