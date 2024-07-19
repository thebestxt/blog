import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"考试记","description":"","frontmatter":{"date":"2013.7.18"},"headers":[],"relativePath":"z/exam_note/index.md","filePath":"z/exam_note/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/exam_note/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="考试记" tabindex="-1">考试记 <a class="header-anchor" href="#考试记" aria-label="Permalink to &quot;考试记&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>都抄吧。我是不会抄。 高考要是让抄，我从高三开始练也不迟。</p><p>呵 呵</p><p>ni ma bi</p><p>X.T. 2013.7.18</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/exam_note/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
