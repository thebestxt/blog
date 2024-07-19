import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/image.DvgCX8mo.png";
const _imports_1 = "/assets/image-1.YXYN6Zc3.png";
const _imports_2 = "/assets/image-2.BAV-Ki7M.png";
const _imports_3 = "/assets/image-3.CEcLNFso.png";
const _imports_4 = "/assets/image-4.5ptPA6Qo.png";
const _imports_5 = "/assets/image-5.r5zOYzEu.png";
const _imports_6 = "/assets/image-6.C0O_K8hw.png";
const _imports_7 = "/assets/image-7.CWePp5i6.png";
const _imports_8 = "/assets/image-8.mOrtqs-Q.png";
const _imports_9 = "/assets/image-9.CCUJlTwb.png";
const _imports_10 = "/assets/image-10.DyRFDqlo.png";
const _imports_11 = "/assets/image-11.Dc0Riemc.png";
const __pageData = JSON.parse('{"title":"王堡","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/castle/index.md","filePath":"game/cuphead/boss/castle/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/castle/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="王堡" tabindex="-1">王堡 <a class="header-anchor" href="#王堡" aria-label="Permalink to &quot;王堡&quot;">​</a></h1><p>王堡中禁止射击，护符也不会生效，但可以使用星界小甜饼来让圣杯小姐出战。玩家需要使用格挡技巧来与王堡中的敌人作战。</p><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1403104861,
    p: 35
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 35 }, null, _parent));
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 36 }, null, _parent));
  _push(`<h2 id="士兵" tabindex="-1">士兵 <a class="header-anchor" href="#士兵" aria-label="Permalink to &quot;士兵&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>士兵的头部是粉色的，被格挡后士兵会失去头部，但仍然会跑下来攻击玩家。玩家需要将目光固定在屏幕顶部，观察是否是有头的士兵跳下来。</p><p>士兵落地后会向玩家的方向奔跑，玩家需要用余光观察自己的位置，如果跑过来的士兵有头部则提前起跳并格挡。将全部士兵的头部都格挡掉之后过关。</p><h2 id="骑士" tabindex="-1">骑士 <a class="header-anchor" href="#骑士" aria-label="Permalink to &quot;骑士&quot;">​</a></h2><p>骑士的鬃毛部分是可以格挡的。骑士大部分时间都在原地摩擦，偶尔还会向玩家发出挑衅。骑士的攻击方式有三种：</p><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"></p><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"></p><ul><li>原地啡一声，向上劈出一个半圆形，随后会原地喘气。这时可以格挡两次。</li></ul><p><img${ssrRenderAttr("src", _imports_3)} alt="alt text"></p><p><img${ssrRenderAttr("src", _imports_4)} alt="alt text"></p><ul><li>蹲下并将剑朝上，随后向上捅一下。随后没有僵直时间，玩家需要在骑士收剑时起跳，可以格挡一次。</li></ul><p><img${ssrRenderAttr("src", _imports_5)} alt="alt text"></p><p><img${ssrRenderAttr("src", _imports_6)} alt="alt text"></p><ul><li>举剑准备冲刺，随后冲向玩家并与玩家互换位置，随后会原地喘气。这时可以格挡两次。</li></ul><p>与骑士作战需要沉得住气，骑士没有用上面列出的三个招式时，玩家就左右移动与骑士一起原地摩擦。格挡20次后击败骑士。</p><h2 id="主教" tabindex="-1">主教 <a class="header-anchor" href="#主教" aria-label="Permalink to &quot;主教&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_7)} alt="alt text"></p><p>主教的头部在屏幕中乱飘。主教的头部是粉色的时候要格挡，格挡后会点亮屏幕中的蜡烛。</p><p><img${ssrRenderAttr("src", _imports_8)} alt="alt text"></p><p>玩家需要触碰蜡烛来熄灭蜡烛。熄灭全部蜡烛后主教的头部又变粉，再格挡头部由此往复。最后主教会点亮全部蜡烛，全部熄灭后格挡主教一次即可过关。</p><h2 id="城堡" tabindex="-1">城堡 <a class="header-anchor" href="#城堡" aria-label="Permalink to &quot;城堡&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_9)} alt="alt text"></p><p>城堡在屏幕右侧磨刀，会向屏幕左侧射出女王的头部。玩家需要使用格挡将女王的头部送到屏幕右侧攻击城堡。这其中会混入不可格挡的骷髅头。磨刀石还会向屏幕左侧射出火花攻击玩家。城堡被攻击8次后过关。</p><h2 id="王后" tabindex="-1">王后 <a class="header-anchor" href="#王后" aria-label="Permalink to &quot;王后&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_10)} alt="alt text"></p><p>王后出现在背景中，画面中有三口大炮，玩家通过格挡大炮的引线向背景中发射炮弹攻击王后。</p><p><img${ssrRenderAttr("src", _imports_11)} alt="alt text"></p><p>王后会召唤与屏幕高度一样高的三枚棋子快速向玩家移动，玩家通过格挡击落棋子。王后还会端出盛满宝物的杯子向玩家抛洒弹幕。</p><p>王后被炮弹击中8次后过关。</p><h2 id="五指轮战" tabindex="-1">五指轮战 <a class="header-anchor" href="#五指轮战" aria-label="Permalink to &quot;五指轮战&quot;">​</a></h2><p>连续轮流与士兵、骑士、主教、城堡、王后作战。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/castle/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
