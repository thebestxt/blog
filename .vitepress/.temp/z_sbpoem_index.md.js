import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"闲来无事，赋诗一首","description":"","frontmatter":{"title":"闲来无事，赋诗一首","date":"2010-09-10T00:00:00.000Z"},"headers":[],"relativePath":"z/sbpoem/index.md","filePath":"z/sbpoem/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/sbpoem/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="闲来无事-赋诗一首" tabindex="-1">闲来无事，赋诗一首 <a class="header-anchor" href="#闲来无事-赋诗一首" aria-label="Permalink to &quot;闲来无事，赋诗一首&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>感谢我那个倒霉同桌给灵感啊，我继续编编</p><p>啊~~~</p><p>大海啊，全是水~</p><p>辣椒啊，真TM辣嘴~</p><p>抬头啊~看见房巴~</p><p>你妈啊，就长俩大腿</p><p>人生在世啊~就为一个嘴</p><p>谁长仨腿啊~就TM是鬼</p><p>房巴上有木头啊~</p><p>大海水挺齁嘴！</p><p>脖子上是脑袋啊</p><p>胳膊上是手</p><p>能唱的是歌啊~</p><p>得用脚走</p><p>我写的这叫诗啊</p><p>人放的那叫屁</p><p>分不清诗和屁</p><p>干脆喝海水</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/sbpoem/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
