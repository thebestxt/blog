import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/image.Cp9ndtH1.png";
const _imports_1 = "/assets/image-1.CTWhHA3p.png";
const _imports_2 = "/assets/image-2.CuKxFgtH.png";
const _imports_3 = "/assets/image-3.CT_XMOSX.png";
const _imports_4 = "/assets/image-4.ZyWN80qP.png";
const __pageData = JSON.parse('{"title":"小丑贝比：嘉年华骚乱","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/clown/index.md","filePath":"game/cuphead/boss/clown/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/clown/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="小丑贝比-嘉年华骚乱" tabindex="-1">小丑贝比：嘉年华骚乱 <a class="header-anchor" href="#小丑贝比-嘉年华骚乱" aria-label="Permalink to &quot;小丑贝比：嘉年华骚乱&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1389711898,
    p: 16
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2><p>打败小丑贝比后就打完了 2 号岛的全部 Boss，可以获得成就。</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 3 }, null, _parent));
  _push(`<p>全都拿到 A 以上评分可以获得</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 10 }, null, _parent));
  _push(`<p>用 DLC 新武器击败一个 Boss 可以获得</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 34 }, null, _parent));
  _push(`<h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"> 贝比驾驶碰碰车前后摩擦，在摩擦几次后会坚决地冲向玩家，此时玩家跳起来迎着贝比冲刺到贝比后面即可。画面上侧还会有吊着的纸板鸭子出现，会有粉色的鸭子可以格挡。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"> 贝比的脑袋变成气球在屏幕中间飘起来，屏幕两侧有打气筒出气嘴。出气嘴会为狗头气球充气并让气球飞向玩家。会有粉色的气球可以格挡。地面上还会有小火车飞驰过去，小火车的车厢可以落脚，但坐得不算很密的乘客会把玩家挤到屏幕左侧，需要跳起来避开。小火车车头的粉色鼻头可以格挡。小火车出现之前可以在画面背景中看到火车从远处开来，可以用这种方式提前准备小火车的到来。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"><img${ssrRenderAttr("src", _imports_3)} alt="alt text"> 贝比骑着马从屏幕左上角或右上角出现，吐一整排的马蹄铁或者两颗马蹄铁攻击玩家。吐整排马蹄铁的时候会有一个马蹄铁的空位，玩家需要提前跑到空位躲避。吐两颗马蹄铁的时候会以波浪的路线飞过，玩家趁马蹄铁向上飞行时冲刺过去即可。有时两颗其中之一是粉色的可以格挡。</p><h2 id="四阶段" tabindex="-1">四阶段 <a class="header-anchor" href="#四阶段" aria-label="Permalink to &quot;四阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_4)} alt="alt text"> 贝比变成旋转木马的背景伞，屏幕上会有一排旋转的座位供玩家落脚。贝比会吐出几只绿色的企鹅，企鹅在地面向上投球来攻击玩家。企鹅可以被打掉。贝比会召唤更快飞驰的火车经过，火车经过时会撞掉全部企鹅。这个阶段的火车里乘客特别密，所以玩家不能在火车上落脚，火车飞驰时玩家需要在上方平台快速弹跳来落脚。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/clown/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
