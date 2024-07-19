import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"这一夜………………","description":"","frontmatter":{"title":"这一夜………………","date":"2009-05-22T00:00:00.000Z"},"headers":[],"relativePath":"z/thisnight/index.md","filePath":"z/thisnight/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/thisnight/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="这一夜" tabindex="-1">这一夜……………… <a class="header-anchor" href="#这一夜" aria-label="Permalink to &quot;这一夜………………&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>这一夜，猪不在，我还坐在电脑前。和饼在一起谈论着事。第一次感受到了有朋友是这样的好，什么事都能在一起说。但是，希望朋友不会背叛，背叛之后，任何秘密都会不是秘密，全部公开。但是我相信他，他会对得起我的这片诚心。朋友是不需要讲这些的，因为当初决定了做朋友就要在心里想着要用自己的心去和人交往。我们都用自己的秘密做了交换，谁都会把这个秘密放在心底。谁会先背叛呢？我想那是一千年以后要想的事，因为近来一千年里，我们不会背叛。永远……永远…… 六饼，别对不起我。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/thisnight/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
