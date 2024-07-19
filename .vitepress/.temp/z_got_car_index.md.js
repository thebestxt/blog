import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"提车了","description":"","frontmatter":{"date":"2021-04-23T00:00:00.000Z"},"headers":[],"relativePath":"z/got_car/index.md","filePath":"z/got_car/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/got_car/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="提车了" tabindex="-1">提车了 <a class="header-anchor" href="#提车了" aria-label="Permalink to &quot;提车了&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>喜提新车，宝骏510 2017年自动时尚型，好像是中配？或者是低配。</p><p>从决定学驾照到提车上路，总共经历了一年左右的时间。曾经总是以“反正以后不知道啥时候买车”来抗拒学驾校，到主动报名学车再主动催家里给钱买车到提车，中间隔了不到8年时间。</p><p>最初决定学车时候，目标是8000块钱买一辆能跑的起来的车。拿到驾驶证之后去看车，在车市改变了想法。在决定就是它了之前，我从未知道我最后会带回来一辆什么样的车。最后它属于我了，我为了它跑了好多趟车管所，最后它真的属于我了。</p><p>比较头疼的事是停车位和停车费。开车这件事完全是热情驱动的，因为学车就是为了以后能开车，所以这一年来对于学车我都异常积极。包括已经提车一周后的今天，我还为此亢奋着。不知道这份热情能保持多久。</p><p>还有一件事，就是觉得提车了就代表又长大了一些。一直以来对长大这件事比较抗拒，很怕有一天突然发现自己已经长大变成自己最讨厌的大人。但在抗拒的途中也有更多新鲜的东西在诱惑着我走向它们，让我在实现目标的同时渐渐有着变成大人的趋势。不知道变成大人这件事是不是无法避免，如果可以避免，我想尽我所能避免。如果无法避免，我想用自己的方式变成自己喜欢的大人。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/got_car/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
