import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于：Flexbox Froggy","description":"","frontmatter":{},"headers":[],"relativePath":"frontend/flexbox_froggy/index.md","filePath":"frontend/flexbox_froggy/index.md","lastUpdated":1721297131000}');
const _sfc_main = { name: "frontend/flexbox_froggy/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-flexbox-froggy" tabindex="-1">关于：Flexbox Froggy <a class="header-anchor" href="#关于-flexbox-froggy" aria-label="Permalink to &quot;关于：Flexbox Froggy&quot;">​</a></h1><p><a href="https://flexboxfroggy.com/" target="_blank" rel="noreferrer">游戏地址</a></p><p>可以用游戏的方式学习弹性盒布局。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("frontend/flexbox_froggy/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
