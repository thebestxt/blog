import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"重生","description":"","frontmatter":{"date":"2013.12.19"},"headers":[],"relativePath":"z/reborn/index.md","filePath":"z/reborn/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/reborn/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="重生" tabindex="-1">重生 <a class="header-anchor" href="#重生" aria-label="Permalink to &quot;重生&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>作为一条咸鱼在腥锅里左右看看都是动力。</p><p>期待着JY大神当年的叼炸天灵魂附体。</p><p>我隔离了所有的兴趣爱好，将一切指针指向高考。把那些愤青、文艺、清新、闷骚以及等等的爱好都用邪法封印将它们封印进内心深处，然后在表面烙下一个深深的咒印(火影忍者)。等到高考结束，一切兵荒马乱安定下来，解邪法印，放纵那些该有的个性。</p><p>而现在的目标是全力针对高考，就好像看见提莫我默默选择了潘森(LOL)。。。这个节骨眼还在用个性跟高考拧着干的，不是韩寒那样根本不用想考试的，就是逗比。</p><p>高考之后的放纵：</p><p>去西藏(中国最大的精神宝库)</p><p>去漠河(中国最北端)</p><p>去杭州(去和小学最好的同学续约)</p><p>小说、漫画、编程、作曲、当家教……</p><p>计划到此为止，计划神马的总是不会如约完成。多年的寒暑假学习计划让我早就放弃治疗了。</p><p>最后的169天！！</p><p>期待我会叼炸天。</p><p>期待我会成功从差生逆袭成学霸。</p><p>期待我的魂淡喵能明白了我的所有苦心。</p><p>期待地狱之后的天堂。</p><p>期待高考之后所有梦想都会如约成真。</p><p>期待明天的数学题不会太恶心。</p><p>期待重生。</p><p>我是咸鱼，我要翻身。(我说)</p><p>我是金子，我会发光的。(韩寒《三重门》后记)</p><p>凤凰涅磐，浴火重生。(三国杀·庞统)</p><p>题也就那么多，想要钻出去，我还需努力。</p><blockquote><p>X.T.<br> 2013.12.19</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/reborn/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
