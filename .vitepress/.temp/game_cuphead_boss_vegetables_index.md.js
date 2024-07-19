import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/02_1.CvXVkLbX.png";
const _imports_1 = "/assets/02_2.C23Z2IeC.png";
const _imports_2 = "/assets/02_3.hwSDeY7T.png";
const __pageData = JSON.parse('{"title":"蔬菜三人组：植物恐慌","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/vegetables/index.md","filePath":"game/cuphead/boss/vegetables/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/vegetables/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="蔬菜三人组-植物恐慌" tabindex="-1">蔬菜三人组：植物恐慌 <a class="header-anchor" href="#蔬菜三人组-植物恐慌" aria-label="Permalink to &quot;蔬菜三人组：植物恐慌&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1388274456,
    p: 2
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 1 }, null, _parent));
  _push(`<h2 id="一阶段-土豆" tabindex="-1">一阶段：土豆 <a class="header-anchor" href="#一阶段-土豆" aria-label="Permalink to &quot;一阶段：土豆&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>会连续喷吐几条...蛇？</p><p>普通难度没啥难度，属于整个游戏的“新手关卡”</p><p>蔬菜这关要拿评分A的话要注意格挡土豆吐出来的粉色的蛇。虽说二阶段也有粉色的雨滴，但不如这个蛇容易格挡。评分中的格挡分要在这一阶段拿满，</p><p>唯一的难点是土豆每一波都会越吐越快，有时候吐的最后一口要一次跳过两条蛇并格挡到最后一条粉色的。</p><h2 id="二阶段-洋葱" tabindex="-1">二阶段：洋葱 <a class="header-anchor" href="#二阶段-洋葱" aria-label="Permalink to &quot;二阶段：洋葱&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"></p><p>招式就是一直哭，左右走躲开即可。</p><p>有时候天上会掉下粉色的眼泪，但不太容易格挡到，因为格挡需要跳起，而眼泪是下落的。</p><p>如果洋葱破土后玩家一直没有攻击，则它会直接回到土里，本关进入三阶段。不建议用这种方式，直接开启的三阶段会多一个萝卜在地上跑，三阶段难度骤升。</p><h2 id="三阶段-萝卜" tabindex="-1">三阶段：萝卜 <a class="header-anchor" href="#三阶段-萝卜" aria-label="Permalink to &quot;三阶段：萝卜&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"></p><p>有两个技能，发射光波和召唤萝卜。</p><p>召唤的小萝卜可以打掉，角度合适的话用豆子枪的强力攻击可以直接清掉一波小萝卜。</p><p>光波发射出来的瞬间方向就固定了，所以可以等发射出来后横向躲避或者直接用烟雾弹迎着光波冲刺过去。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/vegetables/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
