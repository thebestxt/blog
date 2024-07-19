import { ssrRenderAttrs, ssrRenderStyle } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"我的游戏设备","description":"","frontmatter":{},"headers":[],"relativePath":"game/devices.md","filePath":"game/devices.md","lastUpdated":1717483344000}');
const _sfc_main = { name: "game/devices.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="我的游戏设备" tabindex="-1">我的游戏设备 <a class="header-anchor" href="#我的游戏设备" aria-label="Permalink to &quot;我的游戏设备&quot;">​</a></h1><table><thead><tr><th style="${ssrRenderStyle({ "text-align": "left" })}">时间</th><th style="${ssrRenderStyle({ "text-align": "left" })}">设备名</th><th style="${ssrRenderStyle({ "text-align": "left" })}">代号或简称</th><th style="${ssrRenderStyle({ "text-align": "left" })}">故事</th></tr></thead><tbody><tr><td style="${ssrRenderStyle({ "text-align": "left" })}">2003 年，大约是 7 月</td><td style="${ssrRenderStyle({ "text-align": "left" })}">小霸王学习机</td><td style="${ssrRenderStyle({ "text-align": "left" })}">FC</td><td style="${ssrRenderStyle({ "text-align": "left" })}">作为学前班考双百分的奖励，以为是有学习作用而买，结果误打误撞开启了我游戏世界的大门。</td></tr><tr><td style="${ssrRenderStyle({ "text-align": "left" })}">2008 年，除夕期间</td><td style="${ssrRenderStyle({ "text-align": "left" })}">世嘉 16 位机</td><td style="${ssrRenderStyle({ "text-align": "left" })}">MD</td><td style="${ssrRenderStyle({ "text-align": "left" })}">受友人 JY 影响，接触到 16 位机这个机型。用压岁钱和爸妈小金库里拿的钱，在大年初二（或者是初三）在商场里买的。</td></tr><tr><td style="${ssrRenderStyle({ "text-align": "left" })}">2009 年 1 月</td><td style="${ssrRenderStyle({ "text-align": "left" })}">台式电脑</td><td style="${ssrRenderStyle({ "text-align": "left" })}">PC</td><td style="${ssrRenderStyle({ "text-align": "left" })}">初中一年级终于拥有了电脑</td></tr><tr><td style="${ssrRenderStyle({ "text-align": "left" })}">2018 年 7 月</td><td style="${ssrRenderStyle({ "text-align": "left" })}">PlayStation 4 Slim</td><td style="${ssrRenderStyle({ "text-align": "left" })}">PS4</td><td style="${ssrRenderStyle({ "text-align": "left" })}">早在 2017 年 4 月就买过第一台，后来因为毕业带着费劲卖掉了。<br>后来变成了血源启动器</td></tr><tr><td style="${ssrRenderStyle({ "text-align": "left" })}">2018 年 12 月</td><td style="${ssrRenderStyle({ "text-align": "left" })}">Nintendo Switch</td><td style="${ssrRenderStyle({ "text-align": "left" })}">Switch</td><td style="${ssrRenderStyle({ "text-align": "left" })}">早在 2017 年冬就买过第一台，后来因为毕业带着费劲卖掉了。<br>后来变成了塞尔达启动器</td></tr><tr><td style="${ssrRenderStyle({ "text-align": "left" })}">2023 年 5 月</td><td style="${ssrRenderStyle({ "text-align": "left" })}">PlayStation 5</td><td style="${ssrRenderStyle({ "text-align": "left" })}">PS5</td><td style="${ssrRenderStyle({ "text-align": "left" })}"></td></tr><tr><td style="${ssrRenderStyle({ "text-align": "left" })}">2023 年 12 月</td><td style="${ssrRenderStyle({ "text-align": "left" })}">Nintendo Switch Oled 喷射战士3 限定版</td><td style="${ssrRenderStyle({ "text-align": "left" })}">Switch Oled</td><td style="${ssrRenderStyle({ "text-align": "left" })}">是二狗弟弟送我的生日礼物</td></tr></tbody></table></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/devices.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const devices = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  devices as default
};
