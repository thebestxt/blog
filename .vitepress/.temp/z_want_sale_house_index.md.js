import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"有了房子之后的每一天都在想卖房子","description":"","frontmatter":{"date":"2022-05-12T00:00:00.000Z"},"headers":[],"relativePath":"z/want_sale_house/index.md","filePath":"z/want_sale_house/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/want_sale_house/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="有了房子之后的每一天都在想卖房子" tabindex="-1">有了房子之后的每一天都在想卖房子 <a class="header-anchor" href="#有了房子之后的每一天都在想卖房子" aria-label="Permalink to &quot;有了房子之后的每一天都在想卖房子&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>房子要操心的事真的是太多了，真是从买了房子开始每一天都想卖掉。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/want_sale_house/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
