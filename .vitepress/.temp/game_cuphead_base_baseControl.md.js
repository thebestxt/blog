import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"游戏基本操作","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/base/baseControl.md","filePath":"game/cuphead/base/baseControl.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/base/baseControl.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="游戏基本操作" tabindex="-1">游戏基本操作 <a class="header-anchor" href="#游戏基本操作" aria-label="Permalink to &quot;游戏基本操作&quot;">​</a></h1><p>左摇杆移动角色，按射击键攻击，按跳跃键跳跃，按冲刺键冲刺，按特殊键使用特殊技能。</p><p>按住锁定键可以原地站立射击，此时方向键控制射击方向。</p><p>普通攻击可以为特殊攻击充能，消耗充能可以使用特殊技能，充能全满时按特殊攻击键可以使用必杀技。</p><p>茶杯头跳起来再按跳跃键可以短暂格挡，利用这个技巧可以格挡一切关卡内粉色的物体。有的格挡物可以直接为补充 1 个充能。</p><p>圣杯小姐冲刺可以格挡，格挡原理和作用于茶杯头相同。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/base/baseControl.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const baseControl = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  baseControl as default
};
