import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"终于搭好了手机写博客","description":"","frontmatter":{"date":"2020-12-31T00:00:00.000Z"},"headers":[],"relativePath":"z/phone_write/index.md","filePath":"z/phone_write/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/phone_write/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="终于搭好了手机写博客" tabindex="-1">终于搭好了手机写博客 <a class="header-anchor" href="#终于搭好了手机写博客" aria-label="Permalink to &quot;终于搭好了手机写博客&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>一会在另一边更新一下怎么用捷径搭的这一套在手机写博客的东西。</p><p>先庆祝一下，希望自己以后不会再偷懒导致一年一更新了。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/phone_write/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
