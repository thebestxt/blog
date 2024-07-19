import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"今年的计划","description":"","frontmatter":{"date":"2019-02-08T00:00:00.000Z"},"headers":[],"relativePath":"z/plan2019/index.md","filePath":"z/plan2019/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/plan2019/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="今年的计划" tabindex="-1">今年的计划 <a class="header-anchor" href="#今年的计划" aria-label="Permalink to &quot;今年的计划&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>今年的计划：</p><ol><li><p>赚钱。</p></li><li><p><del>稳住工作，拿到明年的年终奖。</del></p></li></ol><p><small style="${ssrRenderStyle({ "color": "red" })}">离职了，去他妈的tx</small></p><ol start="3"><li><p>克己。比如生气时也能保持平静和理智。</p></li><li><p><del>做一摊感情上的死水，学习着不要一撩拨就满池波澜。</del></p></li></ol><p><del>艺总太可爱了，我把持不住。</del></p><p>她死了</p><ol start="5"><li>去北京和上海旅游。</li></ol><p><small style="${ssrRenderStyle({ "color": "red" })}">再加个成都和杭州</small></p><ol start="6"><li><p>看jj或jay的演唱会。</p></li><li><p>在自身以及周边上做减法，让自己专精与更少的东西。减少横向探索，挑出几个适合自己的特性进行深挖。</p></li><li><p>精简朋友圈，避免没必要的社交，不在没必要的人身上浪费时间和感情。</p></li><li><p>独立设计开发一个社交产品。</p></li><li><p>减肥。就从以地铁站为单位跑步开始吧。或者这条可以扩展为“自律”。</p></li><li><p>保持内心宁静。</p></li><li><p>保持年轻、天真与可爱。</p></li><li><p>保持学习。</p></li><li><p>善良，真诚。</p></li><li><p>剩下的就照旧吧。</p></li></ol></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/plan2019/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
