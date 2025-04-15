import { DefaultTheme } from "vitepress";
import WukongData from '../../../docs/game/wukong/data/index.js'

const sidebar: DefaultTheme.SidebarItem[] = [
    { text: '← 返回游戏房', link: '../about' },
    { text: '关于：黑神话悟空 全图鉴', link: 'wukong/index.md' },
    ...WukongData.categorys.map(v => ({ text: `${v.label}`, link: `${v.key}.md` }))
]

export default sidebar