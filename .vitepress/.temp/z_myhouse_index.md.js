import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"我要有房子了","description":"","frontmatter":{"date":"2021-11-21T00:00:00.000Z"},"headers":[],"relativePath":"z/myhouse/index.md","filePath":"z/myhouse/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/myhouse/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="我要有房子了" tabindex="-1">我要有房子了 <a class="header-anchor" href="#我要有房子了" aria-label="Permalink to &quot;我要有房子了&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>从去年十月家里让看房子开始，经历了很多次看房，最后终于敲定了顺达温泉花园的一个5楼小户型。</p><p>81万，两成首付，贷60多万，30年，月供3700。</p><p>今天很兴奋。开心的事是总房款砍了5万，还有我终于借此机会把资本主义的小额贷还上了。难过的事是我又背上了新的贷款。果然我最担心的状态还是出现了，就是小额贷跟房贷果然接上了。</p><p>最开心的还是，我终于有自己的房子了。</p><p>也终于长大了吧。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/myhouse/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
