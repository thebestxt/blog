import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"我的游戏历程","description":"","frontmatter":{},"headers":[],"relativePath":"game/history.md","filePath":"game/history.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/history.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="我的游戏历程" tabindex="-1">我的游戏历程 <a class="header-anchor" href="#我的游戏历程" aria-label="Permalink to &quot;我的游戏历程&quot;">​</a></h1><p>在上一篇 <a href="/game/devices.html">《我的游戏设备》</a>中也提到了，我是从 2003 年因为买了个以为是学习机的游戏机开始，误打误撞打开游戏世界的大门的。时光一转 21 年，这期间不论是精品佳作还是粪作，都玩了很多。下面将按照时间顺序来盘一盘这 21 年期间都玩了什么游戏。</p><p>这个过程中避免不了提到以为友人 —— JY，我们是在 2003 年那台游戏机期间，因为游戏相识的。那天我和奶奶去村头小卖店买东西，看到了坐在小卖店门口摆弄游戏卡的 JY，然后就把他领回了家。这一开始就持续了 21 年。去年我参加了这老家伙的婚礼，做了他的伴郎，并且在婚礼上向在座的所有人介绍了我们 20 多年的友情。</p><h2 id="fc-时代-——-2003-2007" tabindex="-1">FC 时代 —— 2003 - 2007 <a class="header-anchor" href="#fc-时代-——-2003-2007" aria-label="Permalink to &quot;FC 时代 —— 2003 - 2007&quot;">​</a></h2><h2 id="md-时代-——-2007-2008" tabindex="-1">MD 时代 —— 2007 - 2008 <a class="header-anchor" href="#md-时代-——-2007-2008" aria-label="Permalink to &quot;MD 时代 —— 2007 - 2008&quot;">​</a></h2><h2 id="ps1-时代-——-2008-2009" tabindex="-1">PS1 时代 —— 2008 - 2009 <a class="header-anchor" href="#ps1-时代-——-2008-2009" aria-label="Permalink to &quot;PS1 时代 —— 2008 - 2009&quot;">​</a></h2><h2 id="pc-和网游时代-——-2009-2017" tabindex="-1">PC 和网游时代 —— 2009 - 2017 <a class="header-anchor" href="#pc-和网游时代-——-2009-2017" aria-label="Permalink to &quot;PC 和网游时代 —— 2009 - 2017&quot;">​</a></h2><h2 id="现代主机时代-——-2017-至今" tabindex="-1">现代主机时代 —— 2017 至今 <a class="header-anchor" href="#现代主机时代-——-2017-至今" aria-label="Permalink to &quot;现代主机时代 —— 2017 至今&quot;">​</a></h2></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/history.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const history = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  history as default
};
