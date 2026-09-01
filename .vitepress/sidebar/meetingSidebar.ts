import { DefaultTheme } from "vitepress";

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '面试笔记',
        link: 'meeting/'
    },
    {
        text: '自我介绍',
        link: 'intro/'
    },
    {
        text: '2026 找工作',
        collapsed: false,
        items: [
            { text: '新加坡 远程 micro1 Frontend Developer (Vue.js)', link: 'micro1/vue.md' },
            { text: '新加坡 远程 micro1 Frontend Developer (HTML, CSS)', link: 'micro1/front-end.md' },
            { text: '沈鼓集团 前端', link: 'shengu/index.md' },
            { text: '亚康万纬 电网 前端', link: 'yakang/index.md' },
            { text: '思美 电网 前端', link: 'shanggu/index.md' },
            { text: '法朝律师 技术合伙人', link: 'fachao/index.md' },
        ]
    },
    {
        text: '2024-09 公司解散后找工作',
        collapsed: false,
        items: [
            { text: '沈阳 东软汉枫 前端', link: 'neosoft_hf/index.md' },
            { text: '沈阳 厚普 科东 前端', link: 'sy_houpu/index.md' },
            { text: '大连 出口成章 前端', link: 'chukou/index.md' },
            { text: '大连 DEX 全栈偏前端', link: 'dex/index.md' },
        ]
    },
    {
        text: '2023-09 裁员后找工作',
        collapsed: false,
        items: [
            {
                text: '大连 得游 web 全栈', link: 'dena/meeting.md'
            },
            {
                text: '大连 世纪鲲鹏 前端',
                items: [
                    { text: '准备', link: 'kp_2/pre.md' },
                    { text: '面试', link: 'kp_2/prod.md' }
                ]
            },
            {
                text: '大连 长亮科技 前端',
                items: [
                    { text: '准备', link: 'changliang/pre.md' },
                    { text: '面试', link: 'changliang/meeting.md' },
                ]
            },
            {
                text: '大连 中检 前端',
                link: 'ccic/'
            },
            {
                text: '大连 世纪鲲鹏 前端',
                link: 'kp_round1/'
            },
            {
                text: '长沙 健萌 后端 PHP',
                link: 'csc_jianmeng/'
            }
        ]
    },
    {
        text: '2021-10 换工作',
        collapsed: false,
        items: [
            {
                text: '大连 毕马威 前端'
            },
            {
                text: '大连 华信 前端',
            }
        ]
    },
    {
        text: '2019-04 换工作',
        collapsed: false,
        items: [
            {
                text: '大连 互联派 PHP 后端'
            }
        ]
    },
    {
        text: '2018-07 毕业找工作',
        link: '2018graduation/'
    }
]

export default sidebar