/**
 * 站点配置：改这一个文件就能改掉全站的名称、标题规则、作者信息和页脚。
 * 这里没有用任何构建期魔法，改完刷新即可。
 */

export interface SocialLink {
  /** 显示文字，例如 "GitHub" */
  label: string;
  /** 完整链接 */
  href: string;
}

export interface NavItem {
  label: string;
  /** 链接地址；有 children 时可以不填 */
  href?: string;
  /** 二级菜单 */
  children?: NavItem[];
  /** 外部链接：新标签页打开 */
  external?: boolean;
  /** 额外参与高亮的路径前缀，用于让详情页点亮所属导航 */
  match?: string[];
}

/** 页脚的一行文字；带链接的写法用于备案号这类需要跳转的条目 */
export type FooterLine =
  | string
  | {
      text: string;
      href: string;
    };

export interface SiteConfig {
  /** 站点名，用于页头、页脚和标题前缀 */
  name: string;
  /** 页面 <title> 的模板，%s 会被替换成页面标题 */
  titleTemplate: string;
  /** 副标题，首页和页头下方展示 */
  subtitle: string;
  /** 站点描述，用于 <meta name="description"> 与分享卡片 */
  description: string;
  /** 站点地址，用于 canonical / og:url / RSS，发布前记得改 */
  url: string;
  /** 页面语言 */
  locale: string;
  /** 作者信息 */
  author: {
    name: string;
    /** 一句话简介，首页和文章页脚会用到 */
    bio: string;
    /** 头像，默认用站点 logo */
    avatar?: string;
    /** 所属工作室 / 公司 */
    company?: { name: string; href: string };
    email?: string;
    links: SocialLink[];
  };
  /** 顶部导航 */
  nav: NavItem[];
  /** Artalk 评论服务 */
  artalk: {
    server: string;
    /** 必须和 Artalk 后台里的站点名一致 */
    site: string;
  };
  /** GoatCounter 统计 */
  goatcounter: {
    script: string;
    endpoint: string;
    counter: string;
  };
  /** 微信 JS-SDK 分享签名 */
  wechatShare: {
    /** 签名接口，由 xuan_website 提供 */
    endpoint: string;
    /** 分享卡片缩略图，站内绝对路径 */
    image: string;
  };
  /** 页脚，整体居中、逐行展示 */
  footer: {
    /** 版权起始年份，lines 里的 {year} 会替换成 "2026" 或 "2020 - 2026" */
    since: number;
    /** 第一行版权、第二行备案号，后面想加什么加什么；支持 {year} 和 {name} 占位符 */
    lines: FooterLine[];
  };
}

export const site: SiteConfig = {
  name: 'TheBestXT.cc',
  titleTemplate: '%s · TheBestXT',
  subtitle: '从前从前，有个人爱你很久',
  description: '从前从前，有个人爱你很久',
  url: 'https://thebestxt.cc',
  locale: 'zh-CN',
  author: {
    name: 'xt',
    bio: '全栈开发工程师、独立开发者、业余摄影师',
    avatar: '/homepageLogo.png',
    company: { name: '大白猫工作室', href: 'https://studio.thebestxt.cc' },
    email: 'xt@thebestxt.cc',
    links: [
      { label: 'GitHub', href: 'https://github.com/thebestxt' },
      { label: '邮箱', href: 'mailto:xt@thebestxt.cc' },
    ],
  },
  nav: [
    { label: '首页', href: '/' },
    {
      label: '技术博客',
      children: [
        { label: '文章', href: '/blog' },
        { label: '分类', href: '/blog/categories', match: ['/blog/category'] },
        { label: '标签', href: '/blog/tags', match: ['/blog/tag'] },
        { label: '开源贡献', href: '/opensource' },
        { label: '文档站', href: '/documents/', match: ['/documents'] },
        { label: '简历', href: '/me/', match: ['/me'] },
      ],
    },
    {
      label: '爱好',
      children: [
        { label: '游戏房', href: '/game/about' },
        { label: '用过的设备', href: '/pages/devices' },
      ],
    },
    { label: '友情链接', href: '/pages/friends' },
    { label: '作品站', href: '/pages/children' },
    {
      label: '关于',
      children: [
        { label: '关于', href: '/pages/about' },
        { label: '我和二狗', href: '/pages/withergou/' },
        { label: 'Z-Blog', href: 'https://thebeeeestxt.cc/', external: true },
      ],
    },
  ],
  artalk: {
    server: 'https://comment.thebestxt.cc',
    site: 'TheBestXT.cc',
  },
  wechatShare: {
    endpoint: 'https://mynbxuanbro.thebestxt.cc/api/wechat/signature',
    image: '/wechat-share.png',
  },
  goatcounter: {
    script: 'https://stats.thebestxt.cc/count.js',
    endpoint: 'https://stats.thebestxt.cc/count',
    counter: 'https://stats.thebestxt.cc/counter/',
  },
  footer: {
    since: 2016,
    lines: [
      '© {year} {name} 本站所有内容，本站保留一切版权，转载请注明出处。',
      { text: '辽ICP备16009524号-8', href: 'https://beian.miit.gov.cn/' },
      { text: '运行状态 By UptimeRobot', href: 'https://stats.uptimerobot.com/diLtgzouKj' },
      { text: 'RSS 订阅', href: '/rss.xml' },
    ],
  },
};

export default site;
