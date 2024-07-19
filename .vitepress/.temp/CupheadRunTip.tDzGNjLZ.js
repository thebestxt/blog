import { useSSRContext, mergeProps } from "vue";
import { ssrRenderAttrs } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "cuphead-run-tip" }, _attrs))}><div>这关是「跑图关」，过关过程中不攻击任何敌人，跑到终点后可以获得 P 评分。</div><div>全部 6 个跑图关都获得 P 评分可以获得成就 【和平主义者】。</div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/CupheadRunTip.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CupheadRunTip = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  CupheadRunTip as C
};
