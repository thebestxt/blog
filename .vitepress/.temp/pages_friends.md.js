import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"友情链接","description":"","frontmatter":{"date":"2019-07-29T11:10:06.000Z"},"headers":[],"relativePath":"pages/friends.md","filePath":"pages/friends.md","lastUpdated":1714995421000}');
const _sfc_main = { name: "pages/friends.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="友情链接" tabindex="-1">友情链接 <a class="header-anchor" href="#友情链接" aria-label="Permalink to &quot;友情链接&quot;">​</a></h1><h2 id="友情链接-1" tabindex="-1">友情链接 <a class="header-anchor" href="#友情链接-1" aria-label="Permalink to &quot;友情链接&quot;">​</a></h2><p>这里是友情链接</p><p>虽然我很菜，但是也希望可以和更多人交换友链。</p><p><a href="https://zwx.info/?from=thebestxt.cc" target="_blank" rel="noreferrer">狗袋</a></p><p><a href="https://www.zzboy.cn/?from=thebestxt.cc" target="_blank" rel="noreferrer">Patrick Jun&#39;s Blog</a></p><p><a href="https://blog.iret.xyz/?from=thebestxt.cc" target="_blank" rel="noreferrer">Sliver</a></p><p><a href="https://www.cnblogs.com/teapotpot/?from=thebestxt.cc" target="_blank" rel="noreferrer">茶壶</a></p><p><a href="https://blog.csdn.net/j326214730?from=thebestxt.cc" target="_blank" rel="noreferrer">Hermit小新</a></p><p><a href="https://deimo.github.io/?from=thebestxt.cc" target="_blank" rel="noreferrer">jadger</a></p><p>如果你希望和我交换链接，可以在<a href="/pages/about.html">这里</a>找到我联系方式。</p><h2 id="大神链接" tabindex="-1">大神链接 <a class="header-anchor" href="#大神链接" aria-label="Permalink to &quot;大神链接&quot;">​</a></h2><p><a href="https://dmesg.app/about-me/?from=thebestxt.cc" target="_blank" rel="noreferrer">土豆不好吃：Remember me</a></p><p><a href="https://www.dandyweng.com/?from=thebestxt.cc" target="_blank" rel="noreferrer">翁天信：爱好旅行、摄影、设计、和编程的自学者</a></p><p><a href="https://wangyasai.github.io/?from=thebestxt.cc" target="_blank" rel="noreferrer">亚赛：喜欢用编程和设计去创造优雅并美观的可视化作品的数据可视化设计师</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/friends.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const friends = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  friends as default
};
