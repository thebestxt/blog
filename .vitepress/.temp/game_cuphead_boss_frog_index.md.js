import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/1.CFUK3cLa.png";
const _imports_1 = "/assets/2.Di7hjuqK.png";
const _imports_2 = "/assets/3.BiZRo7hO.png";
const __pageData = JSON.parse('{"title":"利比和呱呱：夜总会之灾","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/frog/index.md","filePath":"game/cuphead/boss/frog/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/frog/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="利比和呱呱-夜总会之灾" tabindex="-1">利比和呱呱：夜总会之灾 <a class="header-anchor" href="#利比和呱呱-夜总会之灾" aria-label="Permalink to &quot;利比和呱呱：夜总会之灾&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1388304066,
    p: 3
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 21 }, null, _parent));
  _push(`<h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>两个青蛙都在右侧，绿青蛙会发出波动拳，红青蛙会吐几个小东西。</p><p>波动拳可以按↓一直蹲在地上，有地面过来的波动拳再躲避。红青蛙吐的东西用子弹一碰就没了。</p><p>要拿A评分的话需要在这个阶段格挡粉色的波动拳来拿够格挡的评分。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"></p><p>二阶段开始，绿色青蛙会冲刺到左侧，用跳+冲刺躲开，让两只青蛙在屏幕两侧。</p><p>二阶段红色青蛙会变成电吹风，把玩家向左吹。绿青蛙会发射地球仪，在屏幕中间上下弹跳。</p><p>躲地球仪的技巧是一直保持角色在屏幕右侧，地球仪向上运动时从地球仪下方钻过去。如果此时红青蛙在吹风，还能借到风的加速。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"></p><p>三阶段开始时，绿色青蛙会冲向红色青蛙并被红青蛙暴风吸入，二人合体为老虎机。老虎机每一波都会先发射几个金币，再伸出粉色的手套。玩家格挡粉色手套后老虎机启动，根据转出的图标开启下一个挑战。</p><p>青蛙图案是快速向左移动的跳台，玩家需要连续跳跃来保持站在跳台上。速度越来越快后可能需要一次跳过3~4个跳台。</p><p>老虎图案是跳台喷出黄色的球，需要玩家在球上升时跳跃一次钻过去。</p><p>牛图案是会喷火的圆柱，玩家在地面上观察，如果火焰是朝下的，直接用烟雾弹冲刺过去就行了。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/frog/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
