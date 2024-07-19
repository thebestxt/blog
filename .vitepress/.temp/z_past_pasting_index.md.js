import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"过去正在慢慢过去","description":"","frontmatter":{"date":"2021-02-27T00:00:00.000Z"},"headers":[],"relativePath":"z/past_pasting/index.md","filePath":"z/past_pasting/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/past_pasting/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="过去正在慢慢过去" tabindex="-1">过去正在慢慢过去 <a class="header-anchor" href="#过去正在慢慢过去" aria-label="Permalink to &quot;过去正在慢慢过去&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>看完电影听说达叔(吴孟达)去世了，盯着写着“爆”的热搜，心里挺不是滋味。</p><p>说实话我没看过几部达叔的电影，可能同一年代和80后一代的其他小伙伴，特别是周星驰的影迷，对达叔的喜爱要更大于我一些。</p><p>近些年很多带有童年回忆标签的名人相继离世，让我真正感觉到了时光流逝。继续流逝下去的话，身边的亲人，包括我自己，也都将在这个不可逆转的过程中离开这里。</p><p>有时候我在想，人世真的是“想要留下”的最终答案吗？这个世界不是那么的美好，有没有可能在这里的所有生命体上一辈子在其他空间犯下了什么错误，惩罚就是被清除记忆，发配到我们的人世生存一辈子。现在他们刑满释放了，会恢复原来的记忆，回去继续生活，或者前往下一个空间。</p><p>一切都将过去，眼前的也都会在下一个瞬间成为过去。谁都逃不掉，谁都在这里。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/past_pasting/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
