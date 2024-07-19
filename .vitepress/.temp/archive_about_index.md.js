import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于：旧博客归档","description":"","frontmatter":{},"headers":[],"relativePath":"archive/about/index.md","filePath":"archive/about/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/about/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-旧博客归档" tabindex="-1">关于：旧博客归档 <a class="header-anchor" href="#关于-旧博客归档" aria-label="Permalink to &quot;关于：旧博客归档&quot;">​</a></h1><p>本类别下的内容全部来自于旧网站。从 2024 年 4 月开始，旧域名 xtzero.me 不再续费了，转而换到了新域名：thebestxt.cc。</p><p>由于旧系统是使用本人开发的 Hikari 2，而旧系统不打算继续维护，而且编辑器也不太好用。所以，决定将旧博客的内容整理到这里，作为一个归档。</p><p>本站不是第一次搬家了，但貌似真的是第一次换域名。本站变迁历程可以查看: <a href="/pages/about.html">关于本站</a>。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/about/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
