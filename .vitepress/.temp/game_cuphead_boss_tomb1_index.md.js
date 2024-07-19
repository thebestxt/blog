import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"陵墓 1","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/tomb1/index.md","filePath":"game/cuphead/boss/tomb1/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/tomb1/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="陵墓-1" tabindex="-1">陵墓 1 <a class="header-anchor" href="#陵墓-1" aria-label="Permalink to &quot;陵墓 1&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1388306987,
    p: 4
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 18 }, null, _parent));
  _push(`<h2 id="攻略" tabindex="-1">攻略 <a class="header-anchor" href="#攻略" aria-label="Permalink to &quot;攻略&quot;">​</a></h2><p>格挡鬼魂即可。</p><p>过关后走到码头，让船夫带我们去 4 号墨池岛，解锁圣杯小姐。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/tomb1/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
