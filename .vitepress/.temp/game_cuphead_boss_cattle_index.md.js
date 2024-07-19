import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"水壶爷爷的教程","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/cattle/index.md","filePath":"game/cuphead/boss/cattle/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/cattle/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="水壶爷爷的教程" tabindex="-1">水壶爷爷的教程 <a class="header-anchor" href="#水壶爷爷的教程" aria-label="Permalink to &quot;水壶爷爷的教程&quot;">​</a></h1><p>开篇讲了游戏的剧情，水壶爷爷会教一些基本操作。教程结尾的金币记得拿。</p><p>从教程出来后有个苹果人，跟他对话可以拿到3个金币。往前走到商店，用刚才获得的金币购买一个烟雾弹。</p>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1388249847,
    p: 1
  }, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/cattle/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
