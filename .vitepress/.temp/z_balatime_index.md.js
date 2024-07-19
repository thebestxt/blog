import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"吐槽时间","description":"","frontmatter":{"date":"2013-08-03T00:00:00.000Z"},"headers":[],"relativePath":"z/balatime/index.md","filePath":"z/balatime/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/balatime/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="吐槽时间" tabindex="-1">吐槽时间 <a class="header-anchor" href="#吐槽时间" aria-label="Permalink to &quot;吐槽时间&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>这几天心里想的太特么混乱了事也够乱所以我就不想带标点符号了这样能表达出我内心的混乱我觉得我要是再不崩点啥发泄发泄我就要七窍流血憋死了</p><p>我发现这世界一报还一报从来没有不公平的你犯贱对别人好别人就用冷脸贴你热屁股所以以后自尊自爱就这样挺好我谁也不想了谁爱想我就想不想我拉到每天带基友呵呵呵挺好看我们大麟天天逗我却最后都是让我调戏大麟你要是以后天天这么整开学我就让全班都叫你战五渣班里的人也就那样了本来我想的是放假了一点班里的事都不想我要完全脱离这个集体然后听说有人出现了我还觉得想他们了然后我就发现我是没有存在感的没有人想我所以我就呵呵呵了还是大麟比较好还叫我温尼玛以后你要再叫我温尼玛你就叫包五渣以后这就算是好基友了好基友互撸一辈子就这么定了你爱定不定我给你私定终身了你也追不上你女神以后跟我混得了@包大麟</p><p>一直都是以为撸啊撸跟妹纸不可兼得然后有人感慨以前五杀舒心现在亲爱的更舒心然后我想吐槽我现在这两种同时有为毛找妹纸不找一个跟自己有共同爱好的呢最少也要找一个能包容自己的爱好的人如果我在以前这种收获是不可能有因为妹纸是撸啊撸天敌撸啊撸是妹纸的天敌要是能找一个会撸啊撸的妹纸那该多好@651350635 呵呵呵呵呵 如果说跟人交往是一种游戏我还是引用智哥一句话这游戏得有多难</p><p>吐槽完毕睡觉</p><blockquote><p>Xt 温尼玛<br> 20130803</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/balatime/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
