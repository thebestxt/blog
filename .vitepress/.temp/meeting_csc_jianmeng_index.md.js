import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"健萌面试 后端 PHP","description":"","frontmatter":{},"headers":[],"relativePath":"meeting/csc_jianmeng/index.md","filePath":"meeting/csc_jianmeng/index.md","lastUpdated":1712769669000}');
const _sfc_main = { name: "meeting/csc_jianmeng/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="健萌面试-后端-php" tabindex="-1">健萌面试 后端 PHP <a class="header-anchor" href="#健萌面试-后端-php" aria-label="Permalink to &quot;健萌面试 后端 PHP&quot;">​</a></h1><ol><li><p>以往做过的项目，解决过哪些问题让你记忆犹新？</p></li><li><p>互联派的定时任务项目为什么要用队列</p></li></ol></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("meeting/csc_jianmeng/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
