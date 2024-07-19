import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/01.wzhmFODM.png";
const _imports_1 = "/assets/02.BNVHLXGq.png";
const __pageData = JSON.parse('{"title":"康乃馨·卡格尼：花之怒","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/flower/index.md","filePath":"game/cuphead/boss/flower/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/flower/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="康乃馨·卡格尼-花之怒" tabindex="-1">康乃馨·卡格尼：花之怒 <a class="header-anchor" href="#康乃馨·卡格尼-花之怒" aria-label="Permalink to &quot;康乃馨·卡格尼：花之怒&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1388330075,
    p: 5
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2><p>打完史莱姆往北走，走捷径去花那边，就可以获得</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 26 }, null, _parent));
  _push(`<h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"> 搓手花会喷射种子到天上，落地后会生根发芽，种子长出来的植物生的小植物都可以打掉。</p><p>回旋标要去下层躲避，回力标会飞到屏幕左侧消失，再从屏幕左侧下层飞回来，此时要到上层躲避。跟回旋镖相同的动作是搓出来三颗种子，先到屏幕左侧把种子引过去，再向屏幕右侧跳即可。</p><p>搓手花攥成钻头后会马上发动半个屏幕的攻击，根据拳头的位置跑到上层或下层提前躲避。这个攻击前摇较长，躲到屏幕另一半即可。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"> 猛薅自己的头发进入二阶段，并用藤蔓将下层扑满。期间会喷吐横向的花朵攻击玩家。有的花朵是粉色的则可以格挡。玩家需要用余光观察藤蔓向上蔓延的趋势，提前跳开即将被藤蔓攻击的跳台。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/flower/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
