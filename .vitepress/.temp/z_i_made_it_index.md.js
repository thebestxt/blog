import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"现编的","description":"","frontmatter":{"date":"2020-4-1"},"headers":[],"relativePath":"z/i_made_it/index.md","filePath":"z/i_made_it/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/i_made_it/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="现编的" tabindex="-1">现编的 <a class="header-anchor" href="#现编的" aria-label="Permalink to &quot;现编的&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>你的恋爱都4月1日开始。</p><p>你自己觉得自己女朋友可爱，别人都问你为啥跟她在一起。</p><p>你爱上了单机游戏，被王者荣耀和吃鸡党们孤立。</p><p>你在炎热的7月赶上停电，早上8点体测一千米，转头就要徒步爬8楼。</p><p>你租房子在50平米小屋里遇到傻批室友，天天晚上在隔壁3p。</p><p>你出门上网吧被大雨拦在寝室门口，冲到网吧感冒发烧直接送进医院。</p><p>你女朋友说她忘不了之前的感情，把你丢在晚上10点半之后的寝室外。</p><p>你在21楼说不怎么怎么样就跳楼，对方说你跳吧。</p><p>你把自己感情搅和得一塌糊涂，还给别人当情感导师。</p><p>你自己花呗欠了快一万还跟别人说欠钱不好。</p><p>你王者荣耀躺都躺不上钻石，还说自己找不到王者的男朋友，就是命。</p><p>你身边的朋友连一个爱奇艺会员都没有。</p><p>你工作就没有一天不闹心的时候。</p><p>你的表格就没做对过。</p><p>你的猫冲你狗叫，你还后悔为啥没养个狗。</p><p>你爱的人从来留不住，还说自己作是深情。</p><p>你只敢在愚人节那天表白。</p><p>我在愚人节这天唯一没有欺骗愚人节。</p><blockquote><p>4月1日</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/i_made_it/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
