import { DefaultTheme } from "vitepress"

const childItemGenerate = (text: string, items: DefaultTheme.NavItem[]): DefaultTheme.NavItem => {
  return {
    text,
    items: items as (DefaultTheme.NavItemWithLink | DefaultTheme.NavItemChildren)[],
    activeMatch: items.map(item => item.activeMatch).join('|')
  }
}
let nav: DefaultTheme.NavItem[] = [
  { text: '首页', link: '/' },
  {
    ...childItemGenerate('技术博客', [
      { text: '技术学习', link: '/frontend/frontend/', activeMatch: '/frontend/' },
      { text: '面试笔记', link: '/meeting/meeting/', activeMatch: '/meeting/' },
      { text: '开源贡献', link: '/frontend/opensource/', activeMatch: '/frontend/opensource/' },
      { text: '文档站', link: '/documents/', activeMatch: '/documents/' },
      { text: '旧博客归档', link: '/archive/', activeMatch: '/archive/' },
      { text: '工具箱', link: 'http://tool.thebestxt.cc/', target: '_blank' },
    ])
  },
  {
    ...childItemGenerate('实用工具', [
      { text: '开发工具箱 IT Tools', link: 'http://tool.thebestxt.cc/', target: '_blank', activeMatch: '/tool/' },
      { text: '画板 Excalidraw', link: 'http://draw.thebestxt.cc/', target: '_blank', activeMatch: '/draw/' },
    ])
  },
  {
    ...childItemGenerate('爱好', [
      // { text: '记录', link: '/acg_log/', activeMatch: '/acg_log/' },
      { text: '游戏房', link: '/game/about', activeMatch: '/game/' },
      { text: '用过的设备', link: '/pages/devices/', activeMatch: '/pages/devices/' },
      { text: '摄影站', link: '/photo/photo/', activeMatch: '/photo/photo/' },
      // { text: '吃谷', link: '/goods/index', activeMatch: '/goods/index' },
  // { text: '生活博客', link: '/z/', activeMatch: '/z/' },
    ])
  },

  { text: '友情链接', link: '/pages/friends' },
  { text: '作品站', link: '/pages/children'},
  
  {
    ...childItemGenerate('关于', [
      { text: '关于', link: '/pages/about', activeMatch: '/pages/about|/pages/papperhouse' },
      { text: '我和二狗', link: '/pages/withergou/', activeMatch: '/pages/withergou/' },
    ])
  },

  { text: '支持', link: '/buymecoffee/' },
]
export default nav