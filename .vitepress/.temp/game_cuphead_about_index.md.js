import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"写在最开始","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/about/index.md","filePath":"game/cuphead/about/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/about/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="写在最开始" tabindex="-1">写在最开始 <a class="header-anchor" href="#写在最开始" aria-label="Permalink to &quot;写在最开始&quot;">​</a></h1><h2 id="游戏介绍" tabindex="-1">游戏介绍 <a class="header-anchor" href="#游戏介绍" aria-label="Permalink to &quot;游戏介绍&quot;">​</a></h2><p>《茶杯头》是一款横版冲关射击游戏，相关信息可以查看：</p><p><a href="https://baike.baidu.com/item/%E8%8C%B6%E6%9D%AF%E5%A4%B4" target="_blank" rel="noreferrer">百度百科：茶杯头</a></p><p><a href="https://www.gamersky.com/z/cuphead/" target="_blank" rel="noreferrer">游民星空茶杯头专区</a></p><p><a href="https://cuphead.fandom.com/wiki/Cuphead_Wiki:Main_page" target="_blank" rel="noreferrer">Cuphead Wiki | Fandom</a></p><h2 id="看攻略之前" tabindex="-1">看攻略之前 <a class="header-anchor" href="#看攻略之前" aria-label="Permalink to &quot;看攻略之前&quot;">​</a></h2><p>请先学会怎么玩这个游戏。</p><p>建议从 <a href="/game/cuphead/base/baseControl.html">游戏基本操作</a> 开始看。</p><h2 id="游戏内容构成" tabindex="-1">游戏内容构成 <a class="header-anchor" href="#游戏内容构成" aria-label="Permalink to &quot;游戏内容构成&quot;">​</a></h2><p>游戏有 5 张地图：1 ~ 4号墨池岛以及墨池地狱。其中 4 号墨池岛是需要购买游戏的 DLC 来开启。</p><p>1 ~ 3 号墨池岛各有 2 个走射关，走射关在关卡中会隐藏金币。每个走射关均藏了 5 个金币。走射关不打怪过关可以获得 P 评分，意为 Piece。</p><p>1 ~ 3 号墨池岛各有一个陵墓，每个陵墓过关后可以获得 1 个必杀技。游戏初始状态下是没有必杀技的，此时充能满了也无法使用必杀技。</p><p>4 号墨池岛没有走射关和陵墓，取而代之的是王堡。过关后可以获得金币和成就。</p><p>地图中有隐藏金币。</p><p>金币可以在商店购买子弹和护符。</p><p>游戏共有 43 个成就，在 PS 平台上获得全部成就可以获得白金奖杯【乱作一团】。</p><h2 id="本攻略内容" tabindex="-1">本攻略内容 <a class="header-anchor" href="#本攻略内容" aria-label="Permalink to &quot;本攻略内容&quot;">​</a></h2><ol><li>基本操作</li><li>每个岛的 boss 打 A 评分，收集全部走射关的金币，获得全部 P 评分，普通难度通关。</li><li>每个 boss 打专家难度。1~3 岛、4岛获得两个 S 评分。</li><li>成就查漏补缺，全金币位置整合。</li></ol></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/about/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
