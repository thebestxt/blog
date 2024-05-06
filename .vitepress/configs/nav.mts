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
    ...childItemGenerate('博客分类', [
      { text: '前端学习笔记', link: '/frontend/frontend/', activeMatch: '/frontend/' },
      { text: '面试笔记', link: '/meeting/meeting/', activeMatch: '/meeting/' },
      { text: '摄影学习', link: '/photo/photo/', activeMatch: '/photo/' },
      { text: '旧博客归档', link: '/archive/', activeMatch: '/archive/' },
    ])
  },
  { text: '友情链接', link: '/pages/friends' },
  { text: '作品站', link: '/pages/children'},
  // { text: '生活博客', link: '/z/', activeMatch: '/z/' },
  // 
  { text: '关于', link: '/pages/about', activeMatch: '/pages/about|/me' }
]
export default nav