import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"文档站","description":"","frontmatter":{"sidebar":true,"outline":false},"headers":[],"relativePath":"documents/index.md","filePath":"documents/index.md","lastUpdated":1719340598000}');
const _sfc_main = { name: "documents/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="文档站" tabindex="-1">文档站 <a class="header-anchor" href="#文档站" aria-label="Permalink to &quot;文档站&quot;">​</a></h1><h2 id="文档导航" tabindex="-1">文档导航 <a class="header-anchor" href="#文档导航" aria-label="Permalink to &quot;文档导航&quot;">​</a></h2><p><a href="./vscode-extension-doc/index_xt.html">VS Code 插件开发文档</a></p><h2 id="概述" tabindex="-1">概述 <a class="header-anchor" href="#概述" aria-label="Permalink to &quot;概述&quot;">​</a></h2><p>出于对开源、开放的热爱，以及想要为世界做点什么贡献的想法，一直对做文档很有兴趣。曾经在 LearnKu 参与了很多文档的翻译，这种把文档分成一块一块的大家一起来翻译的感觉真的很棒。</p><p>前段时间做了个文档站，最后停在了做页面样式上。也赶上生活上有一些事情，这个网站就暂时搁置了，再拿起来的时候已经不想继续写了。</p><p>突然想到文档站好像很适合用 VitePress 来做，而且很适合放在技术博客中。于是就创建了这样的一个分类。</p><p>这里起了个头，希望文档这条路真的能干下去。</p><h2 id="文档提交与翻译规则" tabindex="-1">文档提交与翻译规则 <a class="header-anchor" href="#文档提交与翻译规则" aria-label="Permalink to &quot;文档提交与翻译规则&quot;">​</a></h2><p>目前就自己做自己翻译，规则先占位吧。</p><h2 id="准备额外做的一些事情" tabindex="-1">准备额外做的一些事情 <a class="header-anchor" href="#准备额外做的一些事情" aria-label="Permalink to &quot;准备额外做的一些事情&quot;">​</a></h2><ul><li><p>文档站首页（当前）。</p></li><li><p>每个文档独享侧边栏</p></li><li><p>文档开发个单独的主题，增强一些特殊功能。比如在 --- 中添加 oriUrl，主题中增加 “原文档” 链接</p></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
