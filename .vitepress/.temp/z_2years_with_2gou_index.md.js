import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"两年","description":"","frontmatter":{"date":"2022-08-20T00:00:00.000Z"},"headers":[],"relativePath":"z/2years_with_2gou/index.md","filePath":"z/2years_with_2gou/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/2years_with_2gou/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="两年" tabindex="-1">两年 <a class="header-anchor" href="#两年" aria-label="Permalink to &quot;两年&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>谈了两年的恋爱最后的结果是逃到车里痛哭半小时。</p><p>我真的喜欢她啊。</p><p>我已经什么都没法自己做了。</p><p>自己出门半小时之内就会不由自主的往回走。</p><p>我真的不想每个春天夏天秋天冬天都没法出去玩。</p><p>春天冷，夏天热又下雨，秋天可能热可能冷也有可能人多，冬天冷又下雪。</p><p>已经两年了啊，怎么还是跟两年前同样的问题。</p><p>我真的想有人周末缠着我要出门玩。</p><p>我已经连话都说不清楚了。</p><p>我已经不知道如何跟除了她以外的人交流了。</p><p>我真的很痛苦，但又离不开她。</p><p>我已经彻底是个废人了。</p><p>倘若现实生活足够快乐，谁又想躲进内心世界不出来呢。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/2years_with_2gou/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
