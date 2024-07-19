import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"前端学习笔记","description":"","frontmatter":{"lastUpdated":"2024-03-14 17:49:11"},"headers":[],"relativePath":"frontend/frontend/index.md","filePath":"frontend/frontend/index.md","lastUpdated":1712769669000}');
const _sfc_main = { name: "frontend/frontend/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="前端学习笔记" tabindex="-1">前端学习笔记 <a class="header-anchor" href="#前端学习笔记" aria-label="Permalink to &quot;前端学习笔记&quot;">​</a></h1><p>受友人 <a href="https://zwx.info/?from=xtzero_dot_me" target="_blank" rel="noreferrer">狗袋</a> 影响，同样也受最近面试世纪鲲鹏的影响，觉得是该搭建一个体系化的知识库了。</p><p>于是就有了这个文档站，顺便还把旧博客的内容都搬过来了。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("frontend/frontend/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
