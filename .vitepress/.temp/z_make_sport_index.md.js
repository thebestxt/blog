import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"就像是初升的太阳的整理运动","description":"","frontmatter":{"date":"2021-03-24T00:00:00.000Z"},"headers":[],"relativePath":"z/make_sport/index.md","filePath":"z/make_sport/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/make_sport/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="就像是初升的太阳的整理运动" tabindex="-1">就像是初升的太阳的整理运动 <a class="header-anchor" href="#就像是初升的太阳的整理运动" aria-label="Permalink to &quot;就像是初升的太阳的整理运动&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>初升的太阳这个广播体操，到了整理运动时音乐就变成和第一节踏步运动一样的旋律，让人觉得音乐是个循环，而到达这个循环点，整个体操也要结束了。</p><p>可能是得益于自己超长的记忆力，感觉现在所有事情都在以第三人称视角(我爸)展开。也差不多就是26年前，我爸妈25 6岁时候生下了我。我们所出生的时代不同，所以这相隔26年，过得根本不是一样的26岁。</p><p>尽管时代和经历都不相同，但我还是能在这漫长的记忆中找到相同的事。比如我很想知道，三年后，也就是我最早有记忆的时间，30岁的我爸会是什么样的心情。尽管人生不同，在人生的某一些时间点，得到的，想要的，心中的热血，都是一样的吧。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/make_sport/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
