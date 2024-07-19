import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Vue Challenges","description":"","frontmatter":{},"headers":[],"relativePath":"frontend/vue_challenges/index.md","filePath":"frontend/vue_challenges/index.md","lastUpdated":1712769669000}');
const _sfc_main = { name: "frontend/vue_challenges/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="vue-challenges" tabindex="-1">Vue Challenges <a class="header-anchor" href="#vue-challenges" aria-label="Permalink to &quot;Vue Challenges&quot;">​</a></h1><p>是一系列的 Vue 挑战。</p><p><a href="https://cn-vuejs-challenges.netlify.app/" target="_blank" rel="noreferrer">中文地址</a></p><p>这一组笔记记录学习过程。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("frontend/vue_challenges/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
