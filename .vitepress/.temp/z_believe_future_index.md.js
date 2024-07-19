import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"信念与未来","description":"","frontmatter":{"date":"2014-11-10T00:00:00.000Z"},"headers":[],"relativePath":"z/believe_future/index.md","filePath":"z/believe_future/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/believe_future/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="信念与未来" tabindex="-1">信念与未来 <a class="header-anchor" href="#信念与未来" aria-label="Permalink to &quot;信念与未来&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>“ 你要记住，你的对手是全世界，请你用心记住，你的对手应该是全世界。”</p><p>——来自集成测控技术研究所一位学长的文章。</p><p>如果大学的每个人都拿出高三的那股劲，也就没人会吐槽大学毕业生找不到工作了。</p><p>经过近两个月慵懒大学生活的洗礼，我的自警报系统又发现到了有什么不对。</p><p>好吧，是时候去做点正经事了。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/believe_future/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
