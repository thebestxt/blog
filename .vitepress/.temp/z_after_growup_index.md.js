import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"长大后的日子","description":"","frontmatter":{"date":"2019-10-15T00:00:00.000Z"},"headers":[],"relativePath":"z/after_growup/index.md","filePath":"z/after_growup/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/after_growup/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="长大后的日子" tabindex="-1">长大后的日子 <a class="header-anchor" href="#长大后的日子" aria-label="Permalink to &quot;长大后的日子&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>我好累啊。</p><p>最近很久一段时间内的生活给我的直观感受，就是特别累。假期永远不够，永远都想偷懒。</p><p>抱怨越来越多，遇事的第一想法是怎么甩锅。</p><p>越来越不愿意专注去做一件事，喜欢上了一些快消的东西，乐于消磨时间。</p><p>失去了保持学习的习惯，很久没有看书，很久没有写东西。《夏篇》之后，期间尝试了很多次，想试着续写蓝色森林。最后都无疾而终，蓝色森林成了巅峰水平。</p><p>摒弃了记录生活的习惯。《夏篇》源于一次失落与疗伤，记录了从坠入黑暗到与自己和解到重回光明的过程。在漫长的被生活打磨的过程中，我变得“懒得讲”。用现在的心境重新面对当时的场景，可能我就懒得熬到半夜两点去写一篇自己看上去很棒的文章了。</p><p>写作这一块，归根结底，源自于自己懒了，也是因为没有“我写了就可以给他看”的人了。</p><p>变得很穷，而且目前看来是恶性循环。攒不下来钱，每个月钱不够花，越来越穷。只能等一个翻身的机会，但也只能等。</p><p>社会二年级开始了，好难混。离开了学校的虚拟机，很多方面的东西都会失去控制，很多原本觉得“不可能这样子”的事情，就真的很魔幻地“那个样子”了。比如还不上的信用卡和花呗，滥情到再也无法专一的同学，追逐名利不顾一切的朋友。</p><p>人都疯了，都在为了自己而踩着别人往上爬。或者是我疯了，我没跟着爬。我挺淡定的，可能在别人眼里我就是不思进取那类人吧。一面喝着鸡汤说“体验生活本身”，一面哭穷说生活不给留活路。</p><p>生活本身就是这个样子的啊。在虚拟机里，就算是game over了也能再投币，生活里over就是真的over了。生活何曾没有试着逼疯每一个人呢。</p><p>生活也很美好的，比如今天又翻到了高中时听的一首周杰伦串烧。突然想到，好像很久很久都没有自己驰骋在大街上大口喝西北风大声唱歌了。</p><p>高一那年的最好闻的晚风，一直都飘在那首串烧里。是我遗忘了它，它一直在等我。</p><blockquote><p>10月15日</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/after_growup/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
