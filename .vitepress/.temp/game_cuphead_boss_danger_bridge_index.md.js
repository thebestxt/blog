import { useSSRContext, resolveComponent } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { C as CupheadRunTip } from "./CupheadRunTip.tDzGNjLZ.js";
import "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"危险的桥墩","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/danger_bridge/index.md","filePath":"game/cuphead/boss/danger_bridge/index.md","lastUpdated":1717483344000}');
const __default__ = { name: "game/cuphead/boss/danger_bridge/index.md" };
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
      const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="危险的桥墩" tabindex="-1">危险的桥墩 <a class="header-anchor" href="#危险的桥墩" aria-label="Permalink to &quot;危险的桥墩&quot;">​</a></h1>`);
      _push(ssrRenderComponent(CupheadRunTip, null, null, _parent));
      _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
        cid: 1400915384,
        p: 24
      }, null, _parent));
      _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2>`);
      _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 16 }, null, _parent));
      _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 20 }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/danger_bridge/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  __pageData,
  _sfc_main as default
};
