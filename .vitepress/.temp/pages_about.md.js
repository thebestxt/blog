import { ssrRenderAttrs, ssrRenderStyle } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于","description":"","frontmatter":{},"headers":[],"relativePath":"pages/about.md","filePath":"pages/about.md","lastUpdated":1714995421000}');
const _sfc_main = { name: "pages/about.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于" tabindex="-1">关于 <a class="header-anchor" href="#关于" aria-label="Permalink to &quot;关于&quot;">​</a></h1><h2 id="关于本站" tabindex="-1">关于本站 <a class="header-anchor" href="#关于本站" aria-label="Permalink to &quot;关于本站&quot;">​</a></h2><p>这是一个技术博客，学到新东西的时候一般都会来记录一下。</p><p>这个博客经历过几次变迁：</p><ol><li><p>2017 年左右开始使用 typecho 建站，那会还让整个网站跑在 SAE 上。那会专心写过一些内容，后来不就就被维护网站的麻烦事搞烦了。</p></li><li><p>2017 - 2019，放弃 typecho 之后，在自己的公众号上更新了一段时间。</p></li><li><p>2019 - 2021，发现 markdown 语法真香，那段时间刚好玩 CLI 玩得比较嗨，于是使用 hexo 重新搭建了博客，还把之前的写过的内容都搬了进去。</p></li></ol><blockquote><p>在进入下个阶段之前，使用 iOS 上的快捷指令搭建了一个可以快速在手机上写内容然后发布到网站上的功能，用了一段时间。那段时间特别高产，毕竟手机写东西太方便了。</p></blockquote><ol start="4"><li><p>2021 年初，疫情封控导致过年没有回家，在出租屋里自己用 PHP 写了一个很简洁的 SSG，起名叫 Hikari。名字来源于《异度神剑 2》中的女主角「光」。同样地把旧内容都搬了进去。</p></li><li><p>2022.12，入职了新公司后由于在家办公比较清闲，使用空闲时间重写了 Hikari，这次是一个 SSR，基于 Laravel 开发，并带有完整的后台管理系统。Hikari 2 开发完成后给 EasierChina 搭建了官网，还给东软的同学当了毕设。</p></li><li><p>2024.5，xtzero.me 的域名到期了，并且腾讯云以翻了十倍的价格向我展示了账单。于是我换了新的域名：thebestxt.cc，斥巨资连续费 5 年。由于Hikari 2 是基于域名配置的，总要很费劲地去做换域名的工作，索性直接把文章都迁移到 vitepress 中，于是就形成了现在的站点。</p></li></ol><h2 id="关于作者" tabindex="-1">关于作者 <a class="header-anchor" href="#关于作者" aria-label="Permalink to &quot;关于作者&quot;">​</a></h2><blockquote><p>此 readme 在 2024 年 5 月 1 日的时候更新了一次。</p></blockquote><p>用过很多个名字，<strong>xt</strong>,<strong>xtzero</strong>,<strong>傑洛</strong>,<strong>彤彤姐</strong>都是我；</p><p>95年的奔三老男人；</p><p>具有多重人格，会对不同的人表现出不同的一面；</p><p>以创造力和奇怪的创意为长；</p><p>居住并生长于东北，有蒙族血统，是中国人；</p><p>追星，追周杰伦和林俊杰，也爱很多新生代歌手；</p><p>职业是程序员，但对音乐、游戏、漫画等等有趣的东西充满兴趣；</p><p>梦想很多，例如教育、漫画家、作词人、作家、游戏解说，一直在努力着；</p><p>是2.5次元爱好者，喜欢三次元的真实，喜欢二次元的热血和信念；</p><p>国家一级单身表演艺术家，以独门绝技「百分百逢年过节单身」闻名。</p><p>但现在不是单身（2020.08.30，和二狗弟弟）了。</p><p>并且今年（2024）有新的计划，准备和二狗弟弟领证。</p><h2 id="联系方式" tabindex="-1">联系方式 <a class="header-anchor" href="#联系方式" aria-label="Permalink to &quot;联系方式&quot;">​</a></h2><p>微博 <a href="https://weibo.com/xtzero2" target="_blank" rel="noreferrer">@傑洛-</a></p><p>github <a href="https://github.com/xtzero" target="_blank" rel="noreferrer">@xtzero</a></p><p>mail <a href="mailto:xt@thebestxt.cc" target="_blank" rel="noreferrer">xt@thebestxt.cc</a></p><p><a href="/z/" style="${ssrRenderStyle({ "color": "transparent" })}">生活博客入口</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const about = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  about as default
};
