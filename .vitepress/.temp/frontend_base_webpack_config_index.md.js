import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"一套最通用的 webpack 配置","description":"","frontmatter":{},"headers":[],"relativePath":"frontend/base_webpack_config/index.md","filePath":"frontend/base_webpack_config/index.md","lastUpdated":1712769669000}');
const _sfc_main = { name: "frontend/base_webpack_config/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="一套最通用的-webpack-配置" tabindex="-1">一套最通用的 webpack 配置 <a class="header-anchor" href="#一套最通用的-webpack-配置" aria-label="Permalink to &quot;一套最通用的 webpack 配置&quot;">​</a></h1></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("frontend/base_webpack_config/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
