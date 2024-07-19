import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/characters.BYs9GjdH.png";
const __pageData = JSON.parse('{"title":"角色","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/base/characters/index.md","filePath":"game/cuphead/base/characters/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/base/characters/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="角色" tabindex="-1">角色 <a class="header-anchor" href="#角色" aria-label="Permalink to &quot;角色&quot;">​</a></h1><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><h2 id="茶杯头和马克杯人" tabindex="-1">茶杯头和马克杯人 <a class="header-anchor" href="#茶杯头和马克杯人" aria-label="Permalink to &quot;茶杯头和马克杯人&quot;">​</a></h2><p>游戏本体的两个主角，初始 3 生命值，使用跳起来再按跳跃键来触发格挡。</p><p>使用飞机出站时子弹和圣杯小姐不同，具体可以查看 <a href="/game/cuphead/base/weapons/">武器和子弹</a>。</p><h2 id="圣杯小姐" tabindex="-1">圣杯小姐 <a class="header-anchor" href="#圣杯小姐" aria-label="Permalink to &quot;圣杯小姐&quot;">​</a></h2><p>DLC 中新增的角色，会二段跳，下 + 跳跃是无敌翻滚，冲刺可以格挡。初始 4 生命值。</p><p>使用飞机出站时子弹和茶杯头/马克杯人不同，具体可以查看 <a href="/game/cuphead/base/weapons/">武器和子弹</a>。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/base/characters/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
