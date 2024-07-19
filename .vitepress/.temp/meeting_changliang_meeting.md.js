import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"长亮科技的面试","description":"","frontmatter":{},"headers":[],"relativePath":"meeting/changliang/meeting.md","filePath":"meeting/changliang/meeting.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "meeting/changliang/meeting.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="长亮科技的面试" tabindex="-1">长亮科技的面试 <a class="header-anchor" href="#长亮科技的面试" aria-label="Permalink to &quot;长亮科技的面试&quot;">​</a></h1><p>公司名：信飞</p><p>业务：B 端为主，Vue</p><p>前后端分离</p><h2 id="面试题" tabindex="-1">面试题 <a class="header-anchor" href="#面试题" aria-label="Permalink to &quot;面试题&quot;">​</a></h2><ol start="0"><li><p>自我介绍，之前项目怎么分工，你在项目中负责什么</p></li><li><p>JS 数组</p></li></ol><p>迭代器方法(every, some, map, forEach 等)的区别</p><ol start="2"><li><p>JS 实现金额格式显示，思路</p></li><li><p>组件间传值</p></li><li><p>Vue2 和 Vue3 区别</p></li><li><p>事件循环</p></li><li><p>CSS 元素垂直居中</p></li></ol></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("meeting/changliang/meeting.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const meeting = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  meeting as default
};
