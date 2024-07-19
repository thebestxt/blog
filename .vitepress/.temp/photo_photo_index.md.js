import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"摄影学习笔记","description":"","frontmatter":{},"headers":[],"relativePath":"photo/photo/index.md","filePath":"photo/photo/index.md","lastUpdated":1712769669000}');
const _sfc_main = { name: "photo/photo/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="摄影学习笔记" tabindex="-1">摄影学习笔记 <a class="header-anchor" href="#摄影学习笔记" aria-label="Permalink to &quot;摄影学习笔记&quot;">​</a></h1><p>24年初买富士 XT30ii 未果，扭头购入 EOS R10。</p><p>于是开此分区，记录摄影学习历程。</p><p>后期不知道会不会放摄影集。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("photo/photo/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
