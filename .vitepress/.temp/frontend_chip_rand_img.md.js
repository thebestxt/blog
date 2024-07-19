import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"生成随机图片","description":"","frontmatter":{},"headers":[],"relativePath":"frontend/chip/rand_img.md","filePath":"frontend/chip/rand_img.md","lastUpdated":1720289603000}');
const _sfc_main = { name: "frontend/chip/rand_img.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="生成随机图片" tabindex="-1">生成随机图片 <a class="header-anchor" href="#生成随机图片" aria-label="Permalink to &quot;生成随机图片&quot;">​</a></h1><p><a href="https://fastly.picsum.photos/id/1065/200/300" target="_blank" rel="noreferrer">https://fastly.picsum.photos/id/1065/200/300</a></p><p>把这个地址直接放图片地址上，就可以生成随机图片了。</p><p>如果要生成不同的图片，在 url 后面加上参数就可以了。避免缓存。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("frontend/chip/rand_img.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const rand_img = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  rand_img as default
};
