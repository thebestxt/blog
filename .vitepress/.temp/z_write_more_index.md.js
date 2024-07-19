import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"决定以后多写一点","description":"","frontmatter":{"date":"2021-01-07T00:00:00.000Z"},"headers":[],"relativePath":"z/write_more/index.md","filePath":"z/write_more/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/write_more/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="决定以后多写一点" tabindex="-1">决定以后多写一点 <a class="header-anchor" href="#决定以后多写一点" aria-label="Permalink to &quot;决定以后多写一点&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>最初写文开始于学生时代的流水账。开始写作文了之后发现自己有很多能写的，写出来还有很多人喜欢看，于是就一直坚持了下来。中学时期执着于记录家庭和个人的感情经历，大学时阶段性记录生活和思想经历，工作后的第二年在《夏篇》的尝试后，开始以隐晦的形式记录生活，并试着让文章具有艺术性。就这样导致工作后的第三年只写出来几篇连自己都看不上的文章。</p><p>写文章这种事情不应该是刻意的，自己的博客更不必追求艺术性，这样会导致自己陷入给自己挖的坑里。</p><p>以后打算经常写点生活记录，不追求长度和可读性，能保持记录的习惯即可。</p><p>工作后真的是越来越懒了，没有了少年时期的青春和热血，感觉自己越来越要变成讨厌的大人了。这不好。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/write_more/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
