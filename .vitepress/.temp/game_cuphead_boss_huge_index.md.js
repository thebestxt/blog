import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/image-1.CG4JWyQC.png";
const _imports_1 = "/assets/image-2.X20wJEQr.png";
const _imports_2 = "/assets/image.Bc134iJB.png";
const _imports_3 = "/assets/image-3.D4dt2yHK.png";
const _imports_4 = "/assets/image-4.BkOGsyd-.png";
const _imports_5 = "/assets/image-5.DOcgSiqA.png";
const _imports_6 = "/assets/image-7.C538okTm.png";
const _imports_7 = "/assets/image-6.C2WQm6x9.png";
const __pageData = JSON.parse('{"title":"巨人格林斯通：无路可退","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/huge/index.md","filePath":"game/cuphead/boss/huge/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/huge/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="巨人格林斯通-无路可退" tabindex="-1">巨人格林斯通：无路可退 <a class="header-anchor" href="#巨人格林斯通-无路可退" aria-label="Permalink to &quot;巨人格林斯通：无路可退&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1403101831,
    p: 34
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 29 }, null, _parent));
  _push(`<h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p>小矮人敲开石像唤醒巨人。屏幕中央有五个上下移动的平台，同时会有蓄势待发的小矮人只露出一个尖潜伏在地面下。</p><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>如果站在地面上，脚下的尖会蠢蠢欲动，随后小矮人钻出来攻击玩家。</p><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"></p><p>会有小矮人爬上平台，用锤子敲击平台发出火花攻击玩家。</p><p>巨人在屏幕右侧与玩家作战。</p><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"></p><p>· 巨人拉开大嘴，小矮人在巨人嘴中熬制药剂，药剂飘出紫色的烟，上升到随机高度后飞向屏幕左边。偶尔会有粉色的烟可以格挡。</p><p><img${ssrRenderAttr("src", _imports_3)} alt="alt text"></p><p>· 巨人吹哨召唤成群的小矮人骑着野鸭飞过，玩家趴在平台上或是在地面上保持移动即可。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_4)} alt="alt text"></p><p>巨人扯掉胡子倒下去，升降平台消失，画面向左移动。巨人出现在背景中央，双手戴上小丑和魔鬼的手套。</p><p>小丑和魔鬼会互相传球，球在地面上弹跳过程中会碰到玩家。地面偶尔还会鼓包并钻出小矮人跳到空中。小矮人可以被打掉。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_5)} alt="alt text"></p><p>巨人气急败坏，双手掰碎地面，将玩家和碎石一起吞入口中。本阶段玩家在胃里与巨人的内脏作战。</p><p><img${ssrRenderAttr("src", _imports_6)} alt="alt text"></p><p>巨人的胃液中飘着五个头骨供玩家落脚，巨人的器官会吐出骨头和鸡腿，若鸡腿被头骨吞下，此头骨会沉入胃液。若骨头被头骨吞下，则会展示出粉色的手舞足蹈的触手，玩家格挡触手即可恢复全部沉入胃液的头骨。</p><p><img${ssrRenderAttr("src", _imports_7)} alt="alt text"></p><p>胃液中偶尔会跳出小矮人向玩家吹箭，箭头会横向飞行攻击玩家。</p><p>此阶段玩家需要观察并预测鸡腿和骨头的落点，提前从即将沉底的头骨上撤离，并及时格挡粉色触手来恢复头骨。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/huge/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
