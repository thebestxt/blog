import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"冬与春之歌","description":"","frontmatter":{"date":"2020-1-29"},"headers":[],"relativePath":"z/winter_spring/index.md","filePath":"z/winter_spring/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/winter_spring/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="冬与春之歌" tabindex="-1">冬与春之歌 <a class="header-anchor" href="#冬与春之歌" aria-label="Permalink to &quot;冬与春之歌&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>忘记了写年末的总结 不振作的假期让我也忘记了新年计划 拿出了去年烂尾了的四季计划 最中意的还是《夏篇》</p><p>四季计划分为四篇文 计划于2019年完成 《春章》分为两篇 其一记录了春回大地以及满天桃花雨 其二记录了心上的花开 《夏篇》记录了期待与失望 同样成为了生涯最佳作</p><p>到《秋语》，记录了分别</p><p>至于冬季，整个人直接坠入了深渊 以往的冬季是充满暖阳 不管生活如何，每天最爱的都是第一缕阳光 有纯洁的白雪 和床角如炎夏般上午十点半的太阳光 坠入深渊后，天黑了之后就觉得世界崩塌了 每天不知道会陷入什么样的绝望 心态总会伴着天黑逐渐崩溃</p><p>如果冬季写文，之前会写《冬阳》，深渊版本可能就会是《冬狱》。</p><p>所幸，平安夜脱狱 终于恢复自由 迟来的冬阳，就合并进入新一年的春风里吧</p><p>听《我不知道》 鼻翼仿佛飘过久违的春风 春风来自如意街 带有空气加湿器的香味 于上午十点半醒来 于十二点给陌生人致电 于傍晚把大白猫领回家 在冬季结束之前驾驶平衡车跨越跨海大桥 抢在春风来临前在金石滩海边抽了年度第一根烟 在春夏之交烫了锡纸烫 在盛夏换上了粉色套装 在脏兮兮的地板上穿着新买的悟道自拍 顶着星海公园冷风听《稻香》安慰自己只是开除 给小猫取名叫妮娅却最后换了男猫 在4月扮演大公司体制下的炮灰 去星巴克白嫖咖啡画了头像新春版 在桃花盛开的4月15日找到了新工作 在端午节与快乐告别 在8月10日告别如意街 在10月被烦恼缠身 在烦恼中有了自己的台式机 于11月在自己手臂上刻下痕迹 在柠檬的加持下喜欢上了喝酒 于12月回归本心，重新踏上自己的路</p><p>成功成长为社会二年级生 渐渐觉得路也没有多好走 开始觉得赚钱才是第一位的 自己快乐比啥都强</p><p>新年代的开端一点都不美观 不知道接下来的路要怎么走</p><p>新年计划: 不谈恋爱 考个驾照 买个破车 去上海看lol总决赛 回家10次 学习 读书 写＞4篇文 减肥 整个副业 撸猫</p><p>散会</p><p>1月29日</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/winter_spring/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
