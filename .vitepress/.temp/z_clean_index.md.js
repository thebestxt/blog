import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"净","description":"","frontmatter":{"title":"净","date":"2011-05-15T00:00:00.000Z"},"headers":[],"relativePath":"z/clean/index.md","filePath":"z/clean/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/clean/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="净" tabindex="-1">净 <a class="header-anchor" href="#净" aria-label="Permalink to &quot;净&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>一个个畏缩不前，一对对分崩离析。我旁观之，满目萧然，感极而悲。今后，不为情所扰。不等别人，不再等人。吓怕了。随便你们怎么说。我懂了，原来红颜知己（也就是哥们）是比情侣好交的。可以说，这种哥们就是把情侣中累赘那部分去掉。轻松，还省心。不用事事当心，不用处处小心。吵架不用哄，省去肉麻的不少。看别人一对一对分崩离析，我不仅满目萧然，而且渐渐看透这所谓的爱。无非就是分久了寂寞，过长了没劲。无聊极。不现实，扯蛋也。今后净之，心空如山，除了自己，怕再装不下再多人。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/clean/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
