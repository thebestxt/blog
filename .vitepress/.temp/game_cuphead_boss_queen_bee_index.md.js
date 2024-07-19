import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/image.DMT5aRMz.png";
const _imports_1 = "/assets/image-3.DDH7-wfw.png";
const _imports_2 = "/assets/image-2.CD4scOzU.png";
const _imports_3 = "/assets/image-1.BgP157if.png";
const _imports_4 = "/assets/image-4.CBALJWC7.png";
const __pageData = JSON.parse('{"title":"蜂后：蜂巢先驱","description":"","frontmatter":{"outline":[2,3]},"headers":[],"relativePath":"game/cuphead/boss/queen_bee/index.md","filePath":"game/cuphead/boss/queen_bee/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/queen_bee/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="蜂后-蜂巢先驱" tabindex="-1">蜂后：蜂巢先驱 <a class="header-anchor" href="#蜂后-蜂巢先驱" aria-label="Permalink to &quot;蜂后：蜂巢先驱&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1400914101,
    p: 18
  }, null, _parent));
  _push(`<h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>保安替蜂后出战，保安会丢出一个装置，装置向外喷射三角形的物体攻击玩家。每次喷射六个三角，有时会有粉色的可以格挡。还会有蜜蜂职员提着手提包出现。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p>开始蜂后出战</p><p>蜂后会从屏幕顶部降落，降落之前会有提示来让玩家提前知道蜂后出现的位置。蜂后从如下几个技能中任选一个攻击玩家。</p><h3 id="紫色四面体" tabindex="-1">紫色四面体 <a class="header-anchor" href="#紫色四面体" aria-label="Permalink to &quot;紫色四面体&quot;">​</a></h3><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"></p><p>从尖端发射三角形攻击玩家。</p><h3 id="条纹球" tabindex="-1">条纹球 <a class="header-anchor" href="#条纹球" aria-label="Permalink to &quot;条纹球&quot;">​</a></h3><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"></p><p>粉色的条纹球会一直追踪玩家，可以一直被玩家格挡。</p><h3 id="发射导弹" tabindex="-1">发射导弹 <a class="header-anchor" href="#发射导弹" aria-label="Permalink to &quot;发射导弹&quot;">​</a></h3><p><img${ssrRenderAttr("src", _imports_3)} alt="alt text"> 蜂后从屏幕上方中央出现，并通过一条铁链悬挂到屏幕下方，然后向两侧喷射导弹。导弹以S形状的路线向上运动。玩家需要提前判断导弹什么时候经过自己的水平线来提前向下切换平台来躲避。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_4)} alt="alt text"> 蜂后变为一架战斗机，从屏幕顶部冲向屏幕底部并固定在底部。蜂后会发射拳头导弹追踪玩家。有时候蜂后会拿出电锯，从左或从右发动攻击，此时只有屏幕边缘是安全的，玩家需要在看见电锯的时候马上判断方向并提前躲避。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/queen_bee/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
