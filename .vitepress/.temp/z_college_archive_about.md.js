import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于：大学期间的文章归档","description":"","frontmatter":{},"headers":[],"relativePath":"z/college_archive_about.md","filePath":"z/college_archive_about.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/college_archive_about.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-大学期间的文章归档" tabindex="-1">关于：大学期间的文章归档 <a class="header-anchor" href="#关于-大学期间的文章归档" aria-label="Permalink to &quot;关于：大学期间的文章归档&quot;">​</a></h1><p>本次归档时间是 2024 年五一劳动节期间。</p><p>这个分类下收录了我在 2014 - 2018 年读大学这段时间内写的部分文章，根据目前的记忆，还有一部分文章在微博上，跟着旧微博号一起注销掉了。很可惜。</p><p>大一时热血又中二，经常搞出来一些让人挠头的发言。大三后不断觉得时间流逝飞快，同时文章数量也肉眼可见地变得越来越少，直到最后毕业。</p><p>然后就毕业了啊，毕业后的文章就更加越来越少了。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/college_archive_about.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const college_archive_about = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  college_archive_about as default
};
