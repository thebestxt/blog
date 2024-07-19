import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/1.XhXgGUhJ.png";
const _imports_1 = "/assets/2.3TI9YfsB.png";
const _imports_2 = "/assets/03.D-xSO8LZ.png";
const __pageData = JSON.parse('{"title":"希尔达博格：齐柏林的威胁","description":"","frontmatter":{"outline":[2,3]},"headers":[],"relativePath":"game/cuphead/boss/plane/index.md","filePath":"game/cuphead/boss/plane/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/plane/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="希尔达博格-齐柏林的威胁" tabindex="-1">希尔达博格：齐柏林的威胁 <a class="header-anchor" href="#希尔达博格-齐柏林的威胁" aria-label="Permalink to &quot;希尔达博格：齐柏林的威胁&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1388351341,
    p: 6
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2><p>击败希尔达博格后就打完了 1 号岛的全部 Boss，可以获得成就</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 2 }, null, _parent));
  _push(`<p>如果都拿到了 A 以上评分，可以获得</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 9 }, null, _parent));
  _push(`<h2 id="一阶段和二阶段" tabindex="-1">一阶段和二阶段 <a class="header-anchor" href="#一阶段和二阶段" aria-label="Permalink to &quot;一阶段和二阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>常态下会发射“HA”来嘲笑玩家，偶尔还会发射龙卷风跟踪玩家，使用冲刺变小从上下躲开即可。 紫色小飞机有时候会发射粉色子弹，可以格挡。受到一定次数攻击后会冲到左侧并召唤一个星座，再从左侧回到右侧。这段时间需要躲开屏幕中间的部分。</p><p>星座会从金牛座、射手座、双子座中间选两个来构成一二阶段进行战斗。</p><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"></p><h3 id="金牛座" tabindex="-1">金牛座 <a class="header-anchor" href="#金牛座" aria-label="Permalink to &quot;金牛座&quot;">​</a></h3><p>会发动横向贯穿屏幕的攻击，有明显前摇，上下躲避即可。</p><h3 id="双子座" tabindex="-1">双子座 <a class="header-anchor" href="#双子座" aria-label="Permalink to &quot;双子座&quot;">​</a></h3><p>会发射一个火球，火球会顺时针或逆时针一边转动一边发射子弹，跟着子弹的方向躲避即可。</p><h3 id="射手座" tabindex="-1">射手座 <a class="header-anchor" href="#射手座" aria-label="Permalink to &quot;射手座&quot;">​</a></h3><p>会发射一个横穿屏幕的箭，附带三颗蓝色星星，蓝色星星会追踪玩家，也可以被玩家打掉。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"></p><p>希尔达博格变为机械月亮占据屏幕右侧，会发射星星和召唤飞碟。红色飞碟会自动发射激光，需要在它发射之前或之后就冲过去。黄色（棕色？）飞碟会在玩家将要通过时发射激光，所以需要玩家上前试探一下，等激光发射结束后再通过。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/plane/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
