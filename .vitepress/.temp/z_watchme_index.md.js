import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"蹲守","description":"","frontmatter":{"date":"2012.4.7"},"headers":[],"relativePath":"z/watchme/index.md","filePath":"z/watchme/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/watchme/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="蹲守" tabindex="-1">蹲守 <a class="header-anchor" href="#蹲守" aria-label="Permalink to &quot;蹲守&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>家里来了两个陌生人……</p><p>一个男孩，一个女人。似乎曾经认识。</p><p>从两个人饥渴的目光里看得出，他们在期待着什么。</p><p>男孩坐在了我身边。 原来他期待能在今天跟“战友”们好好战斗。 ——他仅仅期待我这个电脑。</p><p>另一个人，一直在这蹲守。 似乎是纵使没有结果，她还要守下去。 似乎是时间会结出果实。</p><p>她坚信？</p><p>她究竟期待着什么？</p><p>“那斑驳的家徽我擦拭了一夜…”</p><p>T’ 2012.4.7</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/watchme/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
