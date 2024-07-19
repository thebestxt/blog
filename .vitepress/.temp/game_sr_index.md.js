import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"关于：《崩坏：星穹铁道》成就","description":"","frontmatter":{},"headers":[],"relativePath":"game/sr/index.md","filePath":"game/sr/index.md","lastUpdated":1718882659000}');
const _sfc_main = { name: "game/sr/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-《崩坏-星穹铁道》成就" tabindex="-1">关于：《崩坏：星穹铁道》成就 <a class="header-anchor" href="#关于-《崩坏-星穹铁道》成就" aria-label="Permalink to &quot;关于：《崩坏：星穹铁道》成就&quot;">​</a></h1><p>是游戏《崩坏：星穹铁道》的成就列表。记录了我都做完了哪些。</p><p>成就列表会在游戏正式服版本更新后更新，如果我没懒的话。</p><p>成就抓取自 <a href="https://starrail.honeyhunterworld.com/i-trailblazer-achievement_series/?lang=CN" target="_blank" rel="noreferrer">https://starrail.honeyhunterworld.com/i-trailblazer-achievement_series/?lang=CN</a>。</p><p>待做功能：</p><ul><li>[] 多选一的计数只计1</li><li>[✅] outline 跳转</li><li>[✅] 多选一成就标注</li><li>[✅] Bug 成就标注</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/sr/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
