import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"想喝可乐","description":"","frontmatter":{"date":"2020-5-31"},"headers":[],"relativePath":"z/wanna_cola/index.md","filePath":"z/wanna_cola/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/wanna_cola/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="想喝可乐" tabindex="-1">想喝可乐 <a class="header-anchor" href="#想喝可乐" aria-label="Permalink to &quot;想喝可乐&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>想喝可乐</p><p>想在寂静的深夜喝可乐。</p><p>想在寂静的深夜里抱着猫吹着夜风喝一杯冰可乐。</p><p>想在夜里独自晃悠在寂静的大街上叼着一根没点燃的烟来一杯可乐。</p><p>想现在就下楼去买。</p><p>想不用打开客厅的灯直接抓起窗户前衣架上我的宽松的裤子套在腿上。</p><p>想一边走向我的白鞋一边把宽松的米色短袖套在身上。</p><p>想听见深夜两点半的电梯声音，看电梯广告。</p><p>想让夜风随意地扬起我的裤脚，再从衣领进入，越过已经饿得不那么隆起的小肚腩，再从衣襟右侧溜走。</p><p>想一屁股坐在小区院子里的长椅上。</p><p>想让长椅的寒气顺着我的屁股传遍全身，然后痛痛快快打个寒噤。</p><p>想去山坡上的菜店买半个西瓜，让老板娘切好，再回到长椅上一边唱歌一边听歌一边打字一边啃光。</p><p>想用一种潇洒又中二的华丽姿势把一兜西瓜皮丢进垃圾桶。</p><p>想看看这么晚了便利店是谁在值班。</p><p>想知道即将顺着衣襟溜走的夜里的风从何而来，途径何方，又去往何处。是不是三个小时后顺便直接扮演清晨的新鲜空气，又是不是在夜幕再次降临时重新变成晚风。</p><p>想知道我之前有没有相遇过这一撮晚风。它是不是贪图我的衣襟，在途径十万八千里之后又绕了回来，重新越过肚腩，从衣襟溜走。</p><p>想知道我口渴多久了。</p><p>想知道可乐还有没有无糖的，还有没有冰镇的。</p><p>想知道下一瓶可乐里的每一个糖分子是不是曾经与我相遇过。</p><p>想知道下一个遇到的人是否在过去的某个时间点曾经与我相遇过。</p><p>想知道此时此刻是不是有另一个人人在天涯的另一个尽头也正在和我一样想喝可乐，是不是也在和我想着一样的问题。</p><p>挺想喝可乐的，但我真的困了。</p><blockquote><p>5月31日</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/wanna_cola/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
