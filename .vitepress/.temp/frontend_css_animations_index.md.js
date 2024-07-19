import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于：CSS - Animations","description":"","frontmatter":{},"headers":[],"relativePath":"frontend/css_animations/index.md","filePath":"frontend/css_animations/index.md","lastUpdated":null}');
const _sfc_main = { name: "frontend/css_animations/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-css-animations" tabindex="-1">关于：CSS - Animations <a class="header-anchor" href="#关于-css-animations" aria-label="Permalink to &quot;关于：CSS - Animations&quot;">​</a></h1><p><a href="https://css-animations.io/" target="_blank" rel="noreferrer">原地址 - https://css-animations.io/</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("frontend/css_animations/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
