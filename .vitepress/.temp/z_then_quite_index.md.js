import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"涌动，又平静","description":"","frontmatter":{"date":"2022-05-22T00:00:00.000Z"},"headers":[],"relativePath":"z/then_quite/index.md","filePath":"z/then_quite/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/then_quite/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="涌动-又平静" tabindex="-1">涌动，又平静 <a class="header-anchor" href="#涌动-又平静" aria-label="Permalink to &quot;涌动，又平静&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>最近很多时候能感受到心中涌动的分享欲，正在心中措辞的时候就被自己打消了下去。一个念头甚至还没被组织成将要表达的语言就消散了。可能这也是要长大了的表现？跟懒得发朋友圈和QQ空间应该是同样的道理吧。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/then_quite/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
