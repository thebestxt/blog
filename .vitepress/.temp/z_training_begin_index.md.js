import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"尝试开始健身","description":"","frontmatter":{"title":null,"date":"2021-05-19 22:38"},"headers":[],"relativePath":"z/training_begin/index.md","filePath":"z/training_begin/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/training_begin/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="尝试开始健身" tabindex="-1">尝试开始健身 <a class="header-anchor" href="#尝试开始健身" aria-label="Permalink to &quot;尝试开始健身&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>买了健身环，磨过了五一小长假，还有搬家，终于打开游戏准备开始健身了。</p><p>第一大关没过去，被BOSS虐了。运动了20分钟，汗流浃背，头上的汗顺着发梢滴在肩膀上。</p><p>真不知道几年前160斤卧推我怎么推起来的。</p><p>越来越胖，越来越懒。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/training_begin/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
