import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于：很久远的日志归档","description":"","frontmatter":{},"headers":[],"relativePath":"z/qzone_archive_about.md","filePath":"z/qzone_archive_about.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/qzone_archive_about.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-很久远的日志归档" tabindex="-1">关于：很久远的日志归档 <a class="header-anchor" href="#关于-很久远的日志归档" aria-label="Permalink to &quot;关于：很久远的日志归档&quot;">​</a></h1><p>本次归档时间是 2024 年五一劳动节期间。</p><p>这个分类下归档了 2009-2014 年期间，从我的小学到高中结束，连载于 QQ 空间的日志内容。</p><p>这次一边归档一边看，发现自己之前真的好能写啊。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/qzone_archive_about.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const qzone_archive_about = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  qzone_archive_about as default
};
