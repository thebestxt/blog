import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/IMG_037C610DDFBC-1.D0apVWJw.jpeg";
const __pageData = JSON.parse('{"title":"DeNA","description":"","frontmatter":{},"headers":[],"relativePath":"meeting/dena/meeting.md","filePath":"meeting/dena/meeting.md","lastUpdated":1720093064000}');
const _sfc_main = { name: "meeting/dena/meeting.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="dena" tabindex="-1">DeNA <a class="header-anchor" href="#dena" aria-label="Permalink to &quot;DeNA&quot;">​</a></h1><p><img${ssrRenderAttr("src", _imports_0)} alt=""></p><h2 id="第一次面试" tabindex="-1">第一次面试 <a class="header-anchor" href="#第一次面试" aria-label="Permalink to &quot;第一次面试&quot;">​</a></h2><ol start="0"><li><p>自我介绍</p></li><li><p>介绍两个之前做过的项目</p></li><li><p>后台项目的权限分配怎么做的</p></li><li><p>路由守卫中怎么针对登录页单独检查登录态</p></li><li><p>如果有需要切图的需求你会用啥</p></li></ol><h2 id="第二次面试" tabindex="-1">第二次面试 <a class="header-anchor" href="#第二次面试" aria-label="Permalink to &quot;第二次面试&quot;">​</a></h2><ol><li><p>在职离职状态</p></li><li><p>离职这段时间做了啥</p></li><li><p>项目协作相关</p></li><li><p>页面上的小游戏，类似大转盘这种，涉及 3D 旋转等</p></li><li><p>向量两种相乘，点乘的几何意义</p></li><li><p>图形学，矩阵变换</p></li><li><p>AI 的注意力机制</p></li><li><p>tcp udp 应答机制</p></li></ol></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("meeting/dena/meeting.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const meeting = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  meeting as default
};
