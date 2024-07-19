import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/image-1.BkgmzLSB.png";
const _imports_1 = "/assets/image.DbnPTFsK.png";
const _imports_2 = "/assets/image-2.D93ocF0p.png";
const _imports_3 = "/assets/image-3.BLZ49MLx.png";
const _imports_4 = "/assets/image-4.CV52yPwe.png";
const _imports_5 = "/assets/image-5.BZRaimP4.png";
const __pageData = JSON.parse('{"title":"秃鹰瓦利：大鸟笼激战","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/bird/index.md","filePath":"game/cuphead/boss/bird/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/bird/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="秃鹰瓦利-大鸟笼激战" tabindex="-1">秃鹰瓦利：大鸟笼激战 <a class="header-anchor" href="#秃鹰瓦利-大鸟笼激战" aria-label="Permalink to &quot;秃鹰瓦利：大鸟笼激战&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, { p: 13 }, null, _parent));
  _push(`<h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p>瓦利会从以下几种攻击方式中随机对玩家进行攻击。</p><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"> 鸟头变成手指，向左发射三个巨型子弹。</p><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"> 向屏幕左侧吐一个鸟蛋，鸟蛋裂开后会分散为三个蛋壳斜着向屏幕右侧飞。</p><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"> 同时偶尔会有一排小鸟从屏幕右侧飞向左侧，一排小鸟的最后一只一般是可格挡的。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_3)} alt="alt text"> 瓦利发射全屏幕的羽毛弹幕，玩家需要提前在瓦利的水平方向找好射击位置，弹幕过来时小幅度上下躲避即可。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_4)} alt="alt text"> 小瓦利上阵，有五个鸟蛋周期性地扩张或收缩，围着小瓦利转。玩家需要看准鸟蛋扩张的机会钻入内圈攻击小瓦利，再看准鸟蛋收缩的机会从内圈出来。小瓦利偶尔会拿起枪攻击玩家，这个子弹都是可以格挡的。</p><h2 id="四阶段" tabindex="-1">四阶段 <a class="header-anchor" href="#四阶段" aria-label="Permalink to &quot;四阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_5)} alt="alt text"> 两只医生小鸟抬着躺在担架上的瓦利。小鸟会向上吐胶囊，胶囊不一定会朝哪个方向分裂来攻击玩家，瓦利在担架上也会变成垃圾桶，吐垃圾来攻击玩家。瓦利还会猛击自己的心脏，心脏射出几枚子弹来攻击玩家。玩家需要在瓦利没有攻击的时候，一边躲避胶囊一边投弹攻击瓦利本体。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/bird/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
