import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"人格分裂者","description":"","frontmatter":{"date":"2012-06-22T00:00:00.000Z"},"headers":[],"relativePath":"z/many_me/index.md","filePath":"z/many_me/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/many_me/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="人格分裂者" tabindex="-1">人格分裂者 <a class="header-anchor" href="#人格分裂者" aria-label="Permalink to &quot;人格分裂者&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<h2 id="_0、预告" tabindex="-1">0、预告 <a class="header-anchor" href="#_0、预告" aria-label="Permalink to &quot;0、预告&quot;">​</a></h2><p>一把刀，一个手腕，或是一个手，都是我的道具。 情感是我的催化剂。 今天有人说了点什么……我就把手腕割开了，之后血流了满地。那个人被镇住了……真有成就感。 愈合的好快……下一次的血液表演很快就可以开始了…… 我和她吵架了。第二人格在悲望中展现了出来。 以死相逼。 只是……视线模糊的瞬间，看见你的背影，说挽回，舍不得你，已是来不及。 我再没能起来……</p><p>啊！ 清晨，一米阳光照射进来。 窗外有鸟叫。 周末的早晨，阳光明媚。 刚才是梦……？ 又想起第二人格……嗜血。会暂时失去理智，事后不记得发生了什么。 刚才是梦……？ 或者是另一个我的真实写照。 真正的我……</p><p>《人格分裂者》——之预告</p><h2 id="_1、序" tabindex="-1">1、序 <a class="header-anchor" href="#_1、序" aria-label="Permalink to &quot;1、序&quot;">​</a></h2><p>第一人格：正常。表现正常，人类，有时会热心，有时也会有脾气。热心待人，从不拿最亲的人与心里最亲的位置开玩笑。也就是说，我说你是我的至亲就一定是，因为不是我最亲的人我不会这样说。第一人格下各种表现都属于正常。但正因为正常，才能准确分析自己情感，以过渡进入另一人格。</p><p>第二人格：嗜血。激发条件，绝望。第一第二人格的过渡期，表现为对血液的轻微狂热，但不溢于言表。轻微绝望会出现第一第二人格交融，即半分裂。嗜血表现为对鲜血的狂热，喜欢自己的血。一定会出现自残行为，自残后恢复正常。高度绝望引发的嗜血可能会更加危险，可能引发轻微的到第三人格的过渡。</p><p>第三人格：死神。人类的本性，绝对绝望之后会失去人性，会出现无意识杀人现象，可能会杀了自己，这是第三人格下最理想的结果。杀了别人不如杀了自己，人格分裂本来是自己的责任，所以自己承担自己的后果是最理想的。</p><p>人格分裂的第二人格因人而异。有人可能会在绝望中表现出安静、沉稳或其他。可能第二人格会反映出一个人的真实情况…第三人格是每个人的本性，谁都会有。人在失去理智的时候往往都会表现出持刀等杀人现象。真实情况需要亲身经历过才能下结论。但是在理论上讲一般经历过第三人格的人都无法存活，也就不可能为我们的研究提供资料。当然一切只是推测。人心难测，就是这个道理。</p><p>声明：本文与任何国家、团体、事件等一概无关。</p><h2 id="_2、阴雨天" tabindex="-1">2、阴雨天 <a class="header-anchor" href="#_2、阴雨天" aria-label="Permalink to &quot;2、阴雨天&quot;">​</a></h2><p>未完待续 to be continue</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/many_me/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
