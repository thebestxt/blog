import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"一些色彩预设文件分享","description":"","frontmatter":{},"headers":[],"relativePath":"photo/pf2share/index.md","filePath":"photo/pf2share/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "photo/pf2share/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="一些色彩预设文件分享" tabindex="-1">一些色彩预设文件分享 <a class="header-anchor" href="#一些色彩预设文件分享" aria-label="Permalink to &quot;一些色彩预设文件分享&quot;">​</a></h1><p><a href="/source/pf.zip">下载地址</a></p><p>文件刚拿到手，准备以后试一试。有好用的单独在下面列出来。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("photo/pf2share/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
