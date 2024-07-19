import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/1.BVswK6n6.webp";
const _imports_1 = "/assets/2.DjA0ccU4.webp";
const _imports_2 = "/assets/3.DmwiEtdH.webp";
const _imports_3 = "/assets/4.48DPULrL.webp";
const _imports_4 = "/assets/5.yvD2Be7O.webp";
const __pageData = JSON.parse('{"title":"游戏世界地图","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/map/index.md","filePath":"game/cuphead/map/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/map/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="游戏世界地图" tabindex="-1">游戏世界地图 <a class="header-anchor" href="#游戏世界地图" aria-label="Permalink to &quot;游戏世界地图&quot;">​</a></h1><h2 id="_1-号墨池岛" tabindex="-1">1 号墨池岛 <a class="header-anchor" href="#_1-号墨池岛" aria-label="Permalink to &quot;1 号墨池岛&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt=""></p><h2 id="_2-号墨池岛" tabindex="-1">2 号墨池岛 <a class="header-anchor" href="#_2-号墨池岛" aria-label="Permalink to &quot;2 号墨池岛&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_1)} alt=""></p><h2 id="_3-号墨池岛" tabindex="-1">3 号墨池岛 <a class="header-anchor" href="#_3-号墨池岛" aria-label="Permalink to &quot;3 号墨池岛&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_2)} alt=""></p><h2 id="墨池地狱" tabindex="-1">墨池地狱 <a class="header-anchor" href="#墨池地狱" aria-label="Permalink to &quot;墨池地狱&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_3)} alt=""></p><h2 id="_4-号墨池岛" tabindex="-1">4 号墨池岛 <a class="header-anchor" href="#_4-号墨池岛" aria-label="Permalink to &quot;4 号墨池岛&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_4)} alt=""></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/map/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
