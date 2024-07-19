import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"旧博客<br/>归档","tagline":"整理了 2024 年 4 月之前更新的技术博客的内容","image":{"src":"/homepageLogo.jpg","alt":"XT"},"actions":[{"theme":"brand","text":"开始阅读","link":"/archive/about/"},{"theme":"alt","text":"关于：旧博客归档","link":"/archive/about/"}]}},"headers":[],"relativePath":"archive/index.md","filePath":"archive/index.md","lastUpdated":1714995421000}');
const _sfc_main = { name: "archive/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
