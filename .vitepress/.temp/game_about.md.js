import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于：XT 的游戏房","description":"","frontmatter":{},"headers":[],"relativePath":"game/about.md","filePath":"game/about.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/about.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-xt-的游戏房" tabindex="-1">关于：XT 的游戏房 <a class="header-anchor" href="#关于-xt-的游戏房" aria-label="Permalink to &quot;关于：XT 的游戏房&quot;">​</a></h1><p>就是爱玩，也算是老玩家。从 2003 年摸到第一台 FC 游戏机开始，到今天已经 21 年了。</p><p>得益于“我会了就要分享给更多人”的性格和原则，从《茶杯头》开始，我也做了第一套游戏攻略。</p><p>又有了全新的博客，在这里就当是一份归档。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/about.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const about = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  about as default
};
