import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"再热血一把","description":"","frontmatter":{"date":"2014.01.05"},"headers":[],"relativePath":"z/reburn/index.md","filePath":"z/reburn/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/reburn/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="再热血一把" tabindex="-1">再热血一把 <a class="header-anchor" href="#再热血一把" aria-label="Permalink to &quot;再热血一把&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>期末考试之前若干天。</p><p>如果我是光，就让自己灿烂吧。</p><p>因为这是一个完全可以自己单机玩下来的游戏。指望不上任何人，也无从感叹什么队友坑人。因为这本来就是单机。我还记得“至少还有你”，还有“你还能陪我走多久呢”，我不是那种能让人依靠的人，所以觉得依靠不了我的就都放弃了我吧，免得我卖了队友再被骂是坑。</p><p>人在高考，身不由己。</p><p>然后是这几天的事。</p><p>PP造反，各种粉刺各种瘤，站也疼坐也疼。我装可怜把伤口冲向世界期望得到关爱，反而被世界泼了一把鲜盐。本来也应该这样，我的伤口凭什么非要强迫别人来替我分担疼痛，这也不是别人的义务。也就我自己能傻了吧唧的看别人伤心了疼了能上去送点关怀。</p><p>算了，吐槽无益，自己知道好了</p><p>目测病情好转，主要是今天一屁股把罪魁祸首坐碎了。</p><p>对好的队友，我依然和以前一样。仇不过夜这是我的原则，正巧我马上就睡觉了。</p><p>听朋友描述大学的日子，真心羡慕嫉妒恨。人家天天活着充实的上层人的日子，护着女神，而我还在整天过着光膀子起光膀子睡的屌丝日子。看看前路，再看看周围，怎么看都是动力。——我要脱坑。</p><p>每个人追求有所不同，所以无从从人学习不学习来判定这个人的RP问题。反正我是要高考的。学到的东西终究会转化为分数，而我正在提高转化底物的含量和转化率。</p><p>还是那样，我一点都没变。</p><p>来到我身边，我会给你我全部体温的热量；与我为敌，我给你十倍冬天的寒冷。</p><p>期末考试在20、21号就开整了，具体的……不吐槽之了。期末考试之前再热血一把，也算是为了过个好年。</p><p>目标：2014.6 go sky</p><blockquote><p>X.T.<br> 2014.01.05</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/reburn/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
