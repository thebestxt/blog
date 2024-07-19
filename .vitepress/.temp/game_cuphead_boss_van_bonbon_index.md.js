import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/1.D0qjMrYW.png";
const _imports_1 = "/assets/image.Cx_Cd2lN.png";
const _imports_2 = "/assets/image-1.Dvo_ugNH.png";
const _imports_3 = "/assets/image-2.uwGdrNnA.png";
const _imports_4 = "/assets/image-3.BjC7Tbm5.png";
const _imports_5 = "/assets/image-4.BfBpv_uu.png";
const _imports_6 = "/assets/2.Dft66A_6.png";
const __pageData = JSON.parse('{"title":"冯·邦邦 男爵夫人：糖果之地","description":"","frontmatter":{"outline":[2,3]},"headers":[],"relativePath":"game/cuphead/boss/van_bonbon/index.md","filePath":"game/cuphead/boss/van_bonbon/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/van_bonbon/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="冯·邦邦-男爵夫人-糖果之地" tabindex="-1">冯·邦邦 男爵夫人：糖果之地 <a class="header-anchor" href="#冯·邦邦-男爵夫人-糖果之地" aria-label="Permalink to &quot;冯·邦邦 男爵夫人：糖果之地&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1389704291,
    p: 10
  }, null, _parent));
  _push(`<h2 id="一至三阶段" tabindex="-1">一至三阶段 <a class="header-anchor" href="#一至三阶段" aria-label="Permalink to &quot;一至三阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>从几个糖果怪物中随机召唤三个来轮番作战：</p><h3 id="糖球" tabindex="-1">糖球 <a class="header-anchor" href="#糖球" aria-label="Permalink to &quot;糖球&quot;">​</a></h3><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"> 一个大糖球带着三个小球追着玩家飞行，迎着它跳起来冲到另一个方向即可。</p><h3 id="妙脆角" tabindex="-1">妙脆角 <a class="header-anchor" href="#妙脆角" aria-label="Permalink to &quot;妙脆角&quot;">​</a></h3><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"> 只会向上下左右四个方向移动，但整体趋势是朝着玩家逼近的。同样迎着它跳起来冲到另一个方向即可。</p><h3 id="甜筒冰淇淋" tabindex="-1">甜筒冰淇淋 <a class="header-anchor" href="#甜筒冰淇淋" aria-label="Permalink to &quot;甜筒冰淇淋&quot;">​</a></h3><p><img${ssrRenderAttr("src", _imports_3)} alt="alt text"> 会斜着跳起来再斜着砸下去，砸到地上时会朝左右两个方向飞溅液体。根据跳起来的方向预判位置，跳起来冲到另一个方向躲开。</p><h3 id="糖球机" tabindex="-1">糖球机 <a class="header-anchor" href="#糖球机" aria-label="Permalink to &quot;糖球机&quot;">​</a></h3><p><img${ssrRenderAttr("src", _imports_4)} alt="alt text"> 会左右乱跑并向天上发射很多糖球，天上的糖球需要玩家左右移动来躲避。整个boss有点像一个会跑的洋葱。</p><h3 id="华夫饼" tabindex="-1">华夫饼 <a class="header-anchor" href="#华夫饼" aria-label="Permalink to &quot;华夫饼&quot;">​</a></h3><p><img${ssrRenderAttr("src", _imports_5)} alt="alt text"> 会满天乱飞，停下的时候会朝八个方向发射饼块，与它保持距离或者是在发射饼块的时候跳到饼块盲区即可。</p><p>与糖果怪物作战时，城堡中有时会有小糖豆从屏幕右跑到左侧，需要与屏幕右侧保持一定距离以提前跳开。有时候会出现粉色的可以格挡的糖豆。</p><p>与糖果怪物作战时，男爵夫人会拿出狙击枪射出一组三个旋转的棉花糖，有时候会有粉色的棉花糖混入其中，可以用来格挡。</p><h2 id="四阶段" tabindex="-1">四阶段 <a class="header-anchor" href="#四阶段" aria-label="Permalink to &quot;四阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_6)} alt="alt text"> 冯邦邦男爵夫人开动城堡向玩家奔驰，画面中央会有一个浮动的平台供玩家落脚，地面上会有滚动的阿尔卑斯硬糖路过，同时男爵夫人会砍下自己的头飞向玩家。需要用余光观察地上的糖果，再利用中央的平台落脚来不断跳动躲避夫人的头。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/van_bonbon/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
