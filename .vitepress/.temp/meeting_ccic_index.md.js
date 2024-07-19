import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"中检外派 前端面试","description":"","frontmatter":{},"headers":[],"relativePath":"meeting/ccic/index.md","filePath":"meeting/ccic/index.md","lastUpdated":1712769669000}');
const _sfc_main = { name: "meeting/ccic/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="中检外派-前端面试" tabindex="-1">中检外派 前端面试 <a class="header-anchor" href="#中检外派-前端面试" aria-label="Permalink to &quot;中检外派 前端面试&quot;">​</a></h1><p>到了做了一小时的前端题。没唠什么技术性的东西。</p><p>最后一个大题是编程题，在 <code>showmebug</code> 平台上做的。</p><p>题面是</p><blockquote><p>在 Vue3 中做一个投票功能，有四个人参选，每天只能总共投10票。页面上要显示每个人的得票数以及占百分比数量。百分比向下取整，并且使用 Element 的进度条组件来显示。</p><p>最下面要显示当前得票数最高的人的名字，如果并列最多则都显示。</p><p>给的代码里还有几个小 bug 得修，要不项目都起不来。</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("meeting/ccic/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
