import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于生活分区","description":"","frontmatter":{},"headers":[],"relativePath":"z/about.md","filePath":"z/about.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/about.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于生活分区" tabindex="-1">关于生活分区 <a class="header-anchor" href="#关于生活分区" aria-label="Permalink to &quot;关于生活分区&quot;">​</a></h1><blockquote><p>原文在 z.xtzero.me/about，原文标题《关于本站》</p></blockquote><p>这是一个记录生活的博客，会不定期更新一些想写的东西。</p><p>目前最喜欢的文章是 <a href="/z/mydlpu/">我在 dlpu 的这四年</a> 和 <a href="/z/summer/">夏篇</a>。</p><p>作者还是个技术博主，你可以前往 <a href="/">技术博客</a>参观。</p><h2 id="关于作者" tabindex="-1">关于作者 <a class="header-anchor" href="#关于作者" aria-label="Permalink to &quot;关于作者&quot;">​</a></h2><p>关于作者的内容在<a href="/pages/about.html">技术博客</a>。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/about.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const about = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  about as default
};
