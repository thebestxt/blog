import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"记忆结成块","description":"","frontmatter":{"date":"2021-01-14T00:00:00.000Z"},"headers":[],"relativePath":"z/memory_freeze/index.md","filePath":"z/memory_freeze/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/memory_freeze/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="记忆结成块" tabindex="-1">记忆结成块 <a class="header-anchor" href="#记忆结成块" aria-label="Permalink to &quot;记忆结成块&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>每次经过一段时间的时候都会想，现在这段生活这么平平无奇，以后应该没有什么回忆的了吧。过了一个阶段之后，下一次再有这种念头的时候，发现上次这段时间已经形成了一段具有特殊气味的回忆了。</p><p>岁月可能就是这样，经历的时候平平无奇，经历过后觉得这段时间体验最差，然后就抛到脑后。随之这段时间在记忆深处慢慢泛黄，形成自己的气味，在一个偶然的时间突然被想起，发现这段记忆早已结块，被封装在时间的角落，散发着它独有的香气。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/memory_freeze/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
