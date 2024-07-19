import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"终于，2018年来了","description":"","frontmatter":{"date":"2018.1.1"},"headers":[],"relativePath":"z/2018comming/index.md","filePath":"z/2018comming/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/2018comming/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="终于-2018年来了" tabindex="-1">终于，2018年来了 <a class="header-anchor" href="#终于-2018年来了" aria-label="Permalink to &quot;终于，2018年来了&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>终于，2018年来了。</p><p>就像四年前，我怀着满满的期望来到了大学，然后念叨着，我是14级的学生，我将在18年毕业。</p><p>那时候的18年，看起来那么远，心里想，18年再有两年就2020年了，跟现在都不是一个十年里的了，那一定很远。</p><p>于是，日子慢慢过，14年入学，当班长混研究所；15年大二，天南海北的玩，早就忘了大学本来要干啥；16年大三，带孩子，忙着单身忙着找对象，忙着在团队中占据一席之地；17年……17年我找到了想一直照顾她的那种女朋友。在团队中的作用日益稳固，做着自己想做的事，也有了未来的方向。</p><p>于是，感觉上很远很远的2018年，就这么来了。</p><p>我不会觉得我老了的，我还能折腾个几十年。互联网人不会老，因为我们每天吸收的，就算是雾霾，也是市面上最新的那一口。</p><p>还有半年就毕业了，在学校积累的一切光荣都将在那一刻被清零。就像《肖申克的救赎》中，老布出狱的那一瞬间，他的人生全都消散了。体制化就是这么可怕，体制化让一个人完全变成环境的一部分，甚至脱离环境就不能生存。我一定不会这样的，四年来，一切的努力都是以“毕业之后离开学校”作为前提。</p><p>大一那年军训，一个教官冲着我们喊，无论你们在高中阶段多么厉害，高考多么辉煌，在这里你们都一样，你们什么都不是。</p><p>当然，那个时候我什么都不是，现在呢？我是，我什么都是。</p><p>然后在这里彻夜难眠，等着下一次的清零。</p><p>新的一年，应该结算一下去年立下的flag。为此，我还找到了去年写的文章。重新读过之后，显然梦想都没有实现。孔明灯上写的梦想，大概实现了一大半:有钱，自由。</p><p>这两个愿望，今年依然。我希望在今年里，我能更多的学习一些新东西来充实自己。希望自己能顺利度过毕业季，顺利变成社会人。</p><p>跟我妈说好了，当年送我来，毕业了还要接我回去。</p><blockquote><p>2018.1.1</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/2018comming/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
