import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"这十年来","description":"","frontmatter":{"date":"2020-01-01T00:00:00.000Z"},"headers":[],"relativePath":"z/10years/index.md","filePath":"z/10years/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/10years/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="这十年来" tabindex="-1">这十年来 <a class="header-anchor" href="#这十年来" aria-label="Permalink to &quot;这十年来&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>2010年，满街大喊“给力”的年代，初中的我跟同桌一起听着新歌《跨时代》，这新的年代就来了。</p><p>当时还没有这么大的年代感。那年我初二，每天有写不完的作业，有喜欢但不敢表白的女生，有每天躲之不及的班主任，还有总以为过不完的校园生活。</p><p>十年就这样过来了。</p><p>十年来，我从初中读到社会二年级。</p><p>周杰伦发了五张专辑，我还是没能去成周杰伦的演唱会。</p><p>我以为永远也不会到来的2018年真的离我很远，但我还是走完了所有的校园生活，顺利毕业了。</p><p>十年前那年喜欢的女生，熬到最后不喜欢了也没追到手。曾经一度以为内向的自己不可能有感情经历，回首望去，不是不可能，而是不适合。</p><p>曾经一度以为生物书上永远也用不上的内容，真真实实地发生在自己身边。</p><p>用十年时间，把计算机从爱好变成了工作。一起讨论C语言的初中好朋友Silver，去了那个我曾经只能在DNF服务器喇叭上才能听说的公司。</p><p>我也来到了自己一直喜欢的海滨城市，并自己赚钱站住了脚。</p><p>很多愿望都实现了。许过很多愿望，我确认眼前的生活就是我最想要的。</p><p>很多愿望也都没有实现，可能命运读到这些愿望的时候，也为我叹了一口气。</p><p>下一个十年，也要继续加油。</p><p>希望遇到事情的时候，都能有2014年面对高考时的勇气，也有2015年面对各路权贵时的独立与自由。</p><p>希望我能一直保持如2012年雨后的纯真，以及2013年和Silver讨论程序时的创造力。</p><p>我喜欢2016年夏天的果断与决绝，也喜欢2016年秋天的细腻与体贴。</p><p>我永远忘记不了2017年夏天的窘迫与努力，也留连于2017年冬天的独立自由。</p><p>2018年夏季是我永远的青春，我在DLPU遇到了愿意一辈子记得的人们，我愿意一辈子守护这段时光。</p><p>2019年的春冬很冷但有大C加入，夏秋热烈但转瞬即逝。</p><p>十年的时光，很快就在脑海中一闪而过。令我很欣慰的是，我都没忘记。这十年来的事情，就像电影一样，以第一人称呈现在我脑海里。</p><p>十年后是什么样呢？</p><p>新闻播报着“30后已经出生，他们看90后就像90后看50后”。</p><p>大C应该还在身边，只是不知道还能不能嚼得动猫粮。</p><p>我应该也有了稳定的住所，也可能已经有了自己的家庭。只是我现在也没想好我能教给我的后代哪些东西。</p><p>那时候我也35岁了，希望我还能保持年轻保持创造力。</p><p>跟大学同学的5年之约和10年之约也都兑现了吧。</p><p>花呗也还清并被我永久关闭了吧。</p><p>…</p><p>21世纪20年代到来了，这个只存在于语文书课文里的年份，就这样慢慢来了。当我真的面对2020这个数字的时候，我竟然一时间不知道该如何面对。</p><p>该着手准备开始下一个十年的努力了。像上一个十年那样，十年后再回头看这一路走来，希望我还是会笑的。</p><p>新年代快乐，大家都要加油。</p><p>1月1日。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/10years/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
