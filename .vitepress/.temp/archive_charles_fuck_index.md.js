import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"charles 在线破解","description":"","frontmatter":{"date":"2021-04-27T15:11:01.000Z"},"headers":[],"relativePath":"archive/charles_fuck/index.md","filePath":"archive/charles_fuck/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/charles_fuck/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="charles-在线破解" tabindex="-1">charles 在线破解 <a class="header-anchor" href="#charles-在线破解" aria-label="Permalink to &quot;charles 在线破解&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, { format: "Y-m-d H:i:s" }, null, _parent));
  _push(`<p><a href="https://tools.zzzmode.com/mytools/charles/" target="_blank" rel="noreferrer">链接</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/charles_fuck/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
