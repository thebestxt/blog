import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"秋语","description":"","frontmatter":{"date":"2019-11-6"},"headers":[],"relativePath":"z/autumn/index.md","filePath":"z/autumn/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/autumn/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="秋语" tabindex="-1">秋语 <a class="header-anchor" href="#秋语" aria-label="Permalink to &quot;秋语&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<h2 id="_01" tabindex="-1">01 <a class="header-anchor" href="#_01" aria-label="Permalink to &quot;01&quot;">​</a></h2><p>是树叶飘落的季节</p><p>有了秋风萧瑟的预兆</p><p>白雪即将飘落</p><p>未来也将会有春去秋归</p><p>这个夏天永远不会回头</p><h2 id="_01-1" tabindex="-1">01 <a class="header-anchor" href="#_01-1" aria-label="Permalink to &quot;01&quot;">​</a></h2><p>我曾在20岁觉得自己太小</p><p>也在24岁察觉到我正在长大</p><p>看一场电影还是会红了眼眶</p><p>看一场比赛还是会为热爱欢呼</p><p>从未对生活表示过妥协</p><p>抗争的路上却狼狈不堪</p><p>为了让生活更贴近想象中的样子</p><p>不断打破现状寻求突破</p><p>我曾追逐前方看不见未来的路</p><p>也曾沉迷有巨鲸飞过的有彩虹留在肩上的梦</p><h2 id="_02" tabindex="-1">02 <a class="header-anchor" href="#_02" aria-label="Permalink to &quot;02&quot;">​</a></h2><p>我于六个月前与艺总心生爱慕两情相悦</p><p>曾愿长相思也愿长相守</p><p>她取代了那看不见的未来</p><p>成为我的梦想</p><p>待来日瓜瓞绵绵，尔昌尔炽</p><p>期以白头之约，书向鸿笺</p><p>欲将红叶之盟，载明鸳谱</p><p>万事俱备之时失掉了本心</p><p>感情就走到此</p><h2 id="_03" tabindex="-1">03 <a class="header-anchor" href="#_03" aria-label="Permalink to &quot;03&quot;">​</a></h2><p>我们确定此时此刻彼此是最适合的</p><p>也确定热恋时真真切切互相喜欢</p><p>曾经为了未来做梦</p><p>如今天各一方</p><p>我们在对世界的认知上产生了无法磨合的偏差</p><p>这很致命，也很无解</p><p>为了彼此都能更好</p><p>我们决定放弃爱情里的互相折磨</p><p>就此分别</p><h2 id="_04" tabindex="-1">04 <a class="header-anchor" href="#_04" aria-label="Permalink to &quot;04&quot;">​</a></h2><p>我会成为想成为的那个人</p><p>她一定也会找到她想要找的那个人</p><p>夏篇中记载了期望和失望</p><p>秋语则诉说了分离</p><p>如叶与枝</p><p>本形影不离</p><p>却一个决定飘落</p><p>却一个象征过往的倔强与凋零</p><p>以后我能秀的只有大白猫了。</p><p>11月6日</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/autumn/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
