import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"windows10与403的气味绑定了","description":"","frontmatter":{"date":"2021-01-01T00:00:00.000Z"},"headers":[],"relativePath":"z/win10_403/index.md","filePath":"z/win10_403/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/win10_403/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="windows10与403的气味绑定了" tabindex="-1">windows10与403的气味绑定了 <a class="header-anchor" href="#windows10与403的气味绑定了" aria-label="Permalink to &quot;windows10与403的气味绑定了&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>拿鼠标在windows10的右上角三个按钮上划来划去，看着渐变的颜色交替闪烁，鼻子里问到了403的气味。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/win10_403/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
