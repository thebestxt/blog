import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"承诺篇－－对我的未来","description":"","frontmatter":{"date":"2012.3.7"},"headers":[],"relativePath":"z/promise_for_myself/index.md","filePath":"z/promise_for_myself/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/promise_for_myself/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="承诺篇-对我的未来" tabindex="-1">承诺篇－－对我的未来 <a class="header-anchor" href="#承诺篇-对我的未来" aria-label="Permalink to &quot;承诺篇－－对我的未来&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>…… 这里便是我实现梦想的地方， 只不过不是在别人脚下躲躲藏藏。</p><pre><code>当我现在别人肩膀上，
面向铺洒晨曦的太阳。


    告诉自己：
        我要灿烂，
        因为我是光。
                                    &gt; X.T
                                    &gt; 2012.3.7
</code></pre></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/promise_for_myself/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
