import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"毕业离歌","description":"","frontmatter":{},"headers":[],"relativePath":"z/bye63_2/index.md","filePath":"z/bye63_2/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/bye63_2/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="毕业离歌" tabindex="-1">毕业离歌 <a class="header-anchor" href="#毕业离歌" aria-label="Permalink to &quot;毕业离歌&quot;">​</a></h1><p>花儿和叶子分不开，</p><p>孩子和父母分不开，</p><p>鱼儿和水分不开，</p><p>就像，</p><p>同学之间不想分开。</p><p>记住，</p><p>同学情，永不变，</p><p>虽然人分开了，</p><p>但我们的心永远在一起。</p><p>天下最纯真的情是同学情，</p><p>天下最讲义气的情是同学情。</p><p>一张同学录，</p><p>将我们的纯真、义气、还有情，</p><p>都紧紧缠绕在一起，</p><p>使我们永生不忘这些同学。</p><p>（于2008年07月04日作于建平县家中</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/bye63_2/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
