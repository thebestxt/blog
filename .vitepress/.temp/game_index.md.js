import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"XT 的游戏房","tagline":"又菜，又爱玩","image":{"src":"/game.png","alt":"XT_GAME"},"actions":[{"theme":"brand","text":"关于：XT 的游戏房","link":"/game/about"},{"theme":"alt","text":"《茶杯头 Cuphead》Wiki","link":"/game/cuphead/index/"},{"theme":"alt","text":"《崩坏：星穹铁道》成就","link":"/game/sr/index"}]}},"headers":[],"relativePath":"game/index.md","filePath":"game/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
