import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/image.CML2foU6.png";
const _imports_1 = "/assets/image-3.AAGEr_I0.png";
const _imports_2 = "/assets/image-2.BNmwgJLF.png";
const _imports_3 = "/assets/image-1.C2moIoSQ.png";
const _imports_4 = "/assets/image-5.4PQsdpW4.png";
const _imports_5 = "/assets/image-6.BQ3T2FdC.png";
const _imports_6 = "/assets/image-7.DN-bRBl5.png";
const _imports_7 = "/assets/image-8.L2Sl0eDP.png";
const __pageData = JSON.parse('{"title":"月光贪杯虫：走私贩子布吉舞","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/boss/worms/index.md","filePath":"game/cuphead/boss/worms/index.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/cuphead/boss/worms/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_CupheadBiliVideoIframe = resolveComponent("CupheadBiliVideoIframe");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="月光贪杯虫-走私贩子布吉舞" tabindex="-1">月光贪杯虫：走私贩子布吉舞 <a class="header-anchor" href="#月光贪杯虫-走私贩子布吉舞" aria-label="Permalink to &quot;月光贪杯虫：走私贩子布吉舞&quot;">​</a></h1><h2 id="视频" tabindex="-1">视频 <a class="header-anchor" href="#视频" aria-label="Permalink to &quot;视频&quot;">​</a></h2>`);
  _push(ssrRenderComponent(_component_CupheadBiliVideoIframe, {
    cid: 1403087162,
    p: 30
  }, null, _parent));
  _push(`<h2 id="一阶段" tabindex="-1">一阶段 <a class="header-anchor" href="#一阶段" aria-label="Permalink to &quot;一阶段&quot;">​</a></h2><p>蜘蛛使用三种不同的攻击方式来攻击玩家。</p><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p><p>· 踢出一团毛毛虫，毛毛虫在屏幕中弹跳，可以被玩家打掉。</p><p><img${ssrRenderAttr("src", _imports_1)} alt="alt text"></p><p>· 打电话召唤飞行幼崽，幼崽在水平方向飞行碰撞玩家。</p><p><img${ssrRenderAttr("src", _imports_2)} alt="alt text"></p><p>· 按下按钮召唤吊在屏幕中的炸弹，炸弹会在玩家路过时爆炸。玩家可以主动引诱炸弹爆炸。</p><p><img${ssrRenderAttr("src", _imports_3)} alt="alt text"></p><p>不一定哪层的屏幕两侧会出现拿枪的手下，发射一个烟圈攻击玩家。烟圈有时是粉色可格挡的。</p><h2 id="二阶段" tabindex="-1">二阶段 <a class="header-anchor" href="#二阶段" aria-label="Permalink to &quot;二阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_4)} alt="alt text"></p><p>蜘蛛下场前将留声机和蚂蚁运送到场上，留声机在第二层中央固定，并向周围发射6条音波射线。</p><p>其中三条顺时针旋转，另外三条逆时针旋转，同时蚂蚁在第二层围着留声机起舞。</p><p>射线中同一旋转方向的三条会偶尔变为黄色再变为红色，红色的射线会对玩家造成伤害。</p><p>玩家需要在射线变黄时准备，变红时用烟雾弹或无敌翻滚躲过去。</p><h2 id="三阶段" tabindex="-1">三阶段 <a class="header-anchor" href="#三阶段" aria-label="Permalink to &quot;三阶段&quot;">​</a></h2><p>蜗牛驾驶食蚁兽出战，同时顶破平台，只留平台两侧。</p><p><img${ssrRenderAttr("src", _imports_5)} alt="alt text"></p><p>食蚁兽会将舌头伸到屏幕两边的外面，吸出一团飞行幼崽和蚂蚁警察，随后喷射出去。这团东西会在屏幕中间弹跳，并可以被玩家打爆。</p><p>食蚁兽将舌头伸出去的时候，舌头是粉色可以格挡的。</p><h2 id="四阶段" tabindex="-1">四阶段 <a class="header-anchor" href="#四阶段" aria-label="Permalink to &quot;四阶段&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_6)} alt="alt text"></p><p>食蚁兽被打败后，月光贪杯虫们会展示一个虚假的通关画面，蜗牛趁机现身并用喇叭喊出音波攻击玩家。</p><p><img${ssrRenderAttr("src", _imports_7)} alt="alt text"></p><p>音波偶尔会变成粉色，可以格挡。蜗牛血量特别少，只是第一次玩的玩家容易被虚假的通关画面欺骗而放松警惕，进而被蜗牛收了残血。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/boss/worms/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
