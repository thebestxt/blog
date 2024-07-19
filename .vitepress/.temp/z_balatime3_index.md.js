import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"吐槽时间 之三","description":"","frontmatter":{"date":"2013-08-16T00:00:00.000Z"},"headers":[],"relativePath":"z/balatime3/index.md","filePath":"z/balatime3/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/balatime3/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="吐槽时间-之三" tabindex="-1">吐槽时间 之三 <a class="header-anchor" href="#吐槽时间-之三" aria-label="Permalink to &quot;吐槽时间 之三&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>暑假的储能值已经达到极限了，到此为止，估计暑假的激情也大致结束了。如今能做的，无非就是默默地看着日子过去，在无尽的作业堆里迎接暑假的尽头。</p><p>就最近几天的事吐吐槽。今天绝对有标点！放心！！</p><p>人没有好坏之分，只是每个人在每个人的心中都不一样。人们总是把公认为好人的称为好人，公认为坏人的称为人渣，公认为比较213的人称为傻逼。群众效应，无非如此。有人将我向好人坏人上定位，最后想到吐血也没有个结论。我不想多呵呵什么，求吐槽哈，求吐槽。</p><p>人际关系没有绝对的好个绝对的坏。关系再好的人也有招人烦的一面。就好像张2再2也有精的时候。要用多面的眼光去看人，徐娘也会唱出铁血丹心一样真汉子的歌的。</p><p>暑假被这么几个话题一直在逼着问:未来，家里事，人际关系，天朝呵呵。未来不想多想，想多了也没用。家里事太乱我也没有插嘴空间就算插嘴也不会有人理我所以我单机，观战模式。人际关系没什么太难的，自己是一块石头，当尖磨成圆，人际关系就没那么难了。但至于该对谁尖，对谁圆，还是斟酌下比较好。天朝呵呵，我就不呵呵了，lol这游戏真难。</p><p>唯一的遗憾就是计划的东西一点没弄，调戏小智放弃了，文字控也没调戏成，还在那肆。这几天又想毁灭毁灭小学生。大麟的女神也没帮他护到手……最大的收获就是2让我改造的可以了，有围裙了。其余的人和事，一切照旧。该远的仍然在越来越远，身边的人还是每天都在陪着我。暑假生活还算不错，劳动了，学习了，没天天lol，对游戏淡了。还好，真心不错。期望中的暑假就这样吧。开学上个状态，一路平推，直取boss首级。</p><p>9学开始应该就是整个一大块日子了吧，直接到6月都是连在一起的。这个没什么槽点，不得把这个事了。</p><p>吐槽先到此为止。过两天会发一篇关于一些送别的事。天天吐槽怪累的。</p><p>荆轲刺秦王。走人！！</p><blockquote><p>X.T. 2013 08 16</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/balatime3/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
