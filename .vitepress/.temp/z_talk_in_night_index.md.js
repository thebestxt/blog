import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"我们决定在夜晚讨论一些事情","description":"","frontmatter":{"date":"2019-11-09T00:00:00.000Z"},"headers":[],"relativePath":"z/talk_in_night/index.md","filePath":"z/talk_in_night/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/talk_in_night/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="我们决定在夜晚讨论一些事情" tabindex="-1">我们决定在夜晚讨论一些事情 <a class="header-anchor" href="#我们决定在夜晚讨论一些事情" aria-label="Permalink to &quot;我们决定在夜晚讨论一些事情&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<h2 id="_1" tabindex="-1">1 <a class="header-anchor" href="#_1" aria-label="Permalink to &quot;1&quot;">​</a></h2><p>-我们讨论一下期望与现实吧？</p><p>-那你还不如去读一读我夏天写的那篇文章。我由于期望的都没有得到回馈，无意中闯进了只有我自己的蓝色森林。我也不敢相信我的内心世界居然是这样的景色，是一片蓝色的圣地。离开时我穿越了一片海，通过水底掉进了另一个世界的天空。我还遇见了彩虹，我打着伞在天上飞行，彩虹挂在肩膀上，我和巨鲸一起飞行。</p><h2 id="_2" tabindex="-1">2 <a class="header-anchor" href="#_2" aria-label="Permalink to &quot;2&quot;">​</a></h2><p>我究竟期待什么呢？</p><p>大概是一个能一眼望穿我内心的人。</p><p>但是那个蓝色的森林，我自己都一眼望不到头。我不知道下次再去的时候里面又是什么样的景色。</p><p>蓝色森林受《24个比利》的启发，我终于将内心世界具象化。我看到了真实存在的内心的世界，我在里边与自己对话，得到了很多想要的答案。</p><h2 id="_3" tabindex="-1">3 <a class="header-anchor" href="#_3" aria-label="Permalink to &quot;3&quot;">​</a></h2></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/talk_in_night/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
