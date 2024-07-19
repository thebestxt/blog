import { useSSRContext, resolveComponent } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { C as CupheadRunTip } from "./CupheadRunTip.tDzGNjLZ.js";
import "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"游乐场狂欢","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/playground/index.md","filePath":"game/cuphead/boss/playground/index.md","lastUpdated":1717483344000}');
const __default__ = { name: "game/cuphead/boss/playground/index.md" };
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="游乐场狂欢" tabindex="-1">游乐场狂欢 <a class="header-anchor" href="#游乐场狂欢" aria-label="Permalink to &quot;游乐场狂欢&quot;">​</a></h1>`);
      _push(ssrRenderComponent(CupheadRunTip, null, null, _parent));
      _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
        cid: 1389706150,
        p: 12
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/playground/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  __pageData,
  _sfc_main as default
};
