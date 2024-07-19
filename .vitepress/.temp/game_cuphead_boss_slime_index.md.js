import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/09.DChGQjcU.png";
const __pageData = JSON.parse('{"title":"伟大的古比：淤泥的诡计","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/slime/index.md","filePath":"game/cuphead/boss/slime/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/slime/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  const _component_CupheadAwardBrand = resolveComponent("CupheadAwardBrand");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="伟大的古比-淤泥的诡计" tabindex="-1">伟大的古比：淤泥的诡计 <a class="header-anchor" href="#伟大的古比-淤泥的诡计" aria-label="Permalink to &quot;伟大的古比：淤泥的诡计&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1388363107,
    p: 9
  }, null, _parent));
  _push(`<h2 id="award" tabindex="-1">成就 <a class="header-anchor" href="#award" aria-label="Permalink to &quot;成就 {#award}&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 31 }, null, _parent));
  _push(ssrRenderComponent(_component_CupheadAwardBrand, { awardIndex: 23 }, null, _parent));
  _push(`<p>其实更建议在这关做【完美过关】（不被击中过关）。因为史莱姆真的是最简单的 boss 了，就算是专家难度也是。</p><h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>以小的形态弹跳，停下来出拳小范围攻击玩家。</p><p>进入二阶段时古比会显示三个可以格挡的问号，是本关唯一可以格挡的物体。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p>变更大并横向出拳。一二阶段的出拳都有很大的前摇，很容易躲避。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p>变为墓碑，会左右跑，停下来时会向下拍。前摇很长，很容易躲避。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/slime/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
