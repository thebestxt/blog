import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"2018 年毕业换工作时的一波面试题汇总","description":"","frontmatter":{},"headers":[],"relativePath":"meeting/2018graduation/index.md","filePath":"meeting/2018graduation/index.md","lastUpdated":1712769669000}');
const _sfc_main = { name: "meeting/2018graduation/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="_2018-年毕业换工作时的一波面试题汇总" tabindex="-1">2018 年毕业换工作时的一波面试题汇总 <a class="header-anchor" href="#_2018-年毕业换工作时的一波面试题汇总" aria-label="Permalink to &quot;2018 年毕业换工作时的一波面试题汇总&quot;">​</a></h1><p><a href="https://mp.weixin.qq.com/s/AL9AM8ukoe9A5N1VqOOkiQ" target="_blank" rel="noreferrer">原文链接</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("meeting/2018graduation/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
