import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"茶杯头 Cuphead Wiki","tagline":"全成就全金币攻略","image":{"src":"/game/cuphead/index/logo.jpg","alt":"XT_GAME"},"actions":[{"theme":"brand","text":"开始","link":"/game/cuphead/about/"},{"theme":"alt","text":"全成就索引","link":"/game/cuphead/awards/"},{"theme":"alt","text":"全金币位置","link":"/game/cuphead/coin/"},{"theme":"alt","text":"全流程攻略","link":"/game/cuphead/boss/cattle/"}]},"features":[{"icon":{"src":"/game/cuphead/index/logo.jpg"},"title":"这游戏哪好玩","details":"那都好玩"},{"icon":{"src":"/game/cuphead/index/logo.jpg"},"title":"这个攻略？","details":"我做的"},{"icon":{"src":"/game/cuphead/index/logo.jpg"},"title":"图啥呢","details":"因为好玩"}]},"headers":[],"relativePath":"game/cuphead/index/index.md","filePath":"game/cuphead/index/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/index/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/index/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
