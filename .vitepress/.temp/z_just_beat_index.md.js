import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"战意上来就是个干","description":"","frontmatter":{"date":"2014.06.06"},"headers":[],"relativePath":"z/just_beat/index.md","filePath":"z/just_beat/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/just_beat/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="战意上来就是个干" tabindex="-1">战意上来就是个干 <a class="header-anchor" href="#战意上来就是个干" aria-label="Permalink to &quot;战意上来就是个干&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>三年过来了，对这种大型的考试，我仍旧是没有一丝惧意。 要的就是这种节奏。</p><p>打了12年副本，终于要杀boss了。想想还有点小激动呢。</p><p>祝我叼炸天。</p><blockquote><p>X.T. 2014.06.06</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/just_beat/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
