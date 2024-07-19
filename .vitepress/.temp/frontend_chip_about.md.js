import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于：知识点随笔记","description":"","frontmatter":{},"headers":[],"relativePath":"frontend/chip/about.md","filePath":"frontend/chip/about.md","lastUpdated":1720093059000}');
const _sfc_main = { name: "frontend/chip/about.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-知识点随笔记" tabindex="-1">关于：知识点随笔记 <a class="header-anchor" href="#关于-知识点随笔记" aria-label="Permalink to &quot;关于：知识点随笔记&quot;">​</a></h1><p>看短视频或是刷 B 站的时候会看到一些细碎的小知识点，建立了这么一个分类，用于记录一些不知道放在哪里的小的知识点。</p><p>部分知识点来自于 B 站的 <a href="https://space.bilibili.com/3494367522195464" target="_blank" rel="noreferrer">渡一教育</a>。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("frontend/chip/about.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const about = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  about as default
};
