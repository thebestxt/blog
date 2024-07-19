import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/image-2.BGbK2s5q.png";
const _imports_1 = "/assets/image-1.Cbt-KliS.png";
const _imports_2 = "/assets/image.DYp-r0j7.png";
const _imports_3 = "/assets/image-3.BCYO_D-N.png";
const _imports_4 = "/assets/image-4.BWJ__DDM.png";
const _imports_5 = "/assets/image-5.DyMFzg2y.png";
const __pageData = JSON.parse('{"title":"恐怖火龙：火焰之旅","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/dragon/index.md","filePath":"game/cuphead/boss/dragon/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/dragon/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="恐怖火龙-火焰之旅" tabindex="-1">恐怖火龙：火焰之旅 <a class="header-anchor" href="#恐怖火龙-火焰之旅" aria-label="Permalink to &quot;恐怖火龙：火焰之旅&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1389708530,
    p: 15
  }, null, _parent));
  _push(`<h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p>火龙在屏幕右侧攻击玩家。</p><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"> 发射一串直线飞行的光波，光波的最后一个环是可以格挡的。上下跳来躲开。要拿A评价的话要在这个阶段把格挡分拿够。</p><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"> 发射两个对称的按波浪轨迹飞行的火球，趁着火球在屏幕中间的时候冲刺过去。</p><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"> 使用尾巴从屏幕底部向上攻击玩家。尾巴会在底部蓄力一段时间，并伴有音效。提前观察到并躲开即可。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_3)} alt="alt text"> 火龙在屏幕左侧，伸出舌头让火球们走出。</p><p>火球会列队从屏幕左侧向右侧走，调皮的火球会发出“嘻”的一声然后跳向玩家，玩家迎着火球的方向跳起即可。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_4)} alt="alt text"> 火龙分裂成三头龙，吐火球或喷火攻击玩家。</p><p>火龙吐的火球在收到攻击后会分裂成四个方向继续飞行，不能使用追踪子弹，不然会满屏飞分裂子弹。这一阶段建议使用充能枪，不打子弹只打火龙本体。</p><p><img${ssrRenderAttr("src", _imports_5)} alt="alt text"> 火龙的其中一个头会偶尔变成喷火枪向右喷射火焰，贯穿整个屏幕宽度。需要提前观察哪个头变成了喷火枪，并上下切换平台来提前躲避。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/dragon/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
