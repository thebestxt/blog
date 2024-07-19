import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"XT 的","tagline":"生活博客","actions":[{"theme":"brand","text":"关于生活博客","link":"/z/about"},{"theme":"alt","text":"返回技术博客","link":"/pages/about"}]},"features":[{"title":"一个隐秘的地方","details":"没有导航入口，能看到的应该都是我直接发的链接吧？"},{"title":"内容归档","details":"2009 - 至今的内容均已重新归档"}]},"headers":[],"relativePath":"z/index.md","filePath":"z/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
