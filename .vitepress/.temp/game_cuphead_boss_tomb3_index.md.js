import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"陵墓 3","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/tomb3/index.md","filePath":"game/cuphead/boss/tomb3/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/tomb3/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="陵墓-3" tabindex="-1">陵墓 3 <a class="header-anchor" href="#陵墓-3" aria-label="Permalink to &quot;陵墓 3&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1400914791,
    p: 22
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2><p>这关的鬼魂特别密集，可以在这关获得</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 27 }, null, _parent));
  _push(`<p>过关后就拿到了全部的必杀技，可以获得</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 14 }, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/tomb3/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
