import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"成就查漏补缺","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/awards/others.md","filePath":"game/cuphead/awards/others.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/awards/others.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="成就查漏补缺" tabindex="-1">成就查漏补缺 <a class="header-anchor" href="#成就查漏补缺" aria-label="Permalink to &quot;成就查漏补缺&quot;">​</a></h1><p>除了上面全部关卡中获取的成就外，还有一些成就是没有完成的。</p><h2 id="all_coin" tabindex="-1">收集全部金币，搬空商店 <a class="header-anchor" href="#all_coin" aria-label="Permalink to &quot;收集全部金币，搬空商店 {#all_coin}&quot;">​</a></h2><p>参考：<a href="/game/cuphead/coin/">全金币位置</a></p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 15 }, null, _parent));
  _push(`<h2 id="pro" tabindex="-1">专家难度 <a class="header-anchor" href="#pro" aria-label="Permalink to &quot;专家难度 {#pro}&quot;">​</a></h2><p>肯定是要把 1 ~ 3 岛和墨池地狱的专家难度打一遍的，能过就行，不需要考虑评分。</p><p>在<a href="/game/cuphead/boss/slime/">史莱姆</a>关（或者这些关里选一个自己最顺手的）拿一个 <a href="/game/cuphead/base/score/">S 评分</a>。</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 13 }, null, _parent));
  _push(`<p>战胜魔鬼后就算在专家难度通关了。</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 8 }, null, _parent));
  _push(`<p>4 岛里随便挑一关打专家难度拿 S 评分。</p>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 38 }, null, _parent));
  _push(`<h2 id="all_award" tabindex="-1">全部成就完成 <a class="header-anchor" href="#all_award" aria-label="Permalink to &quot;全部成就完成 {#all_award}&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 0 }, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/awards/others.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const others = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  others as default
};
