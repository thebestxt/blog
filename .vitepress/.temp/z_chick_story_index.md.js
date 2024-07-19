import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"鸡窝物语","description":"","frontmatter":{"date":"2020-04-21T00:00:00.000Z"},"headers":[],"relativePath":"z/chick_story/index.md","filePath":"z/chick_story/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/chick_story/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="鸡窝物语" tabindex="-1">鸡窝物语 <a class="header-anchor" href="#鸡窝物语" aria-label="Permalink to &quot;鸡窝物语&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>正如你所见的那样，包括你我在内，连同眼前的一山一树，或者是同事朋友，就算是眼前的这只大白猫，都生活在眼前的鸡窝里。鸡窝里有形形色色的人和动物，或许也有像猫的狗。</p><p>鸡窝里每天都会有很多有意思的事，我可以举出一些发生在小叽——我笔下的主角——身上的一些事。</p><p>比如买奶茶的路上连续遇到喜欢的女生，勇敢上前搭讪，却被对方告知自己在红浪漫会所上班，还被塞了单日满十次赠三次优惠券。</p><p>比如突然喜欢一首歌，单曲循环了一个月，最后连歌词里的一个标点符号都听不进去了。</p><p>比如在聚会上对一个朋友带来的单身女孩心动，酒过三巡后女孩说自己被婊子配狗戴了环保帽，男朋友跟闺蜜在自己的床上翻云覆雨被自己撞见。</p><p>比如在跟一个女孩交往的过程中，被每天每夜持续怀疑“你是不是不爱我了”，还被怀疑手机里有天大的秘密。</p><p>小叽太惨了，我这么觉得，他也这么觉得。在每一个即将夜幕降临的傍晚，他都会坐在巨大的落地窗前——他不需要工作，或是上学什么的。他是我笔下的人物，属于二维世界，或者说属于精神世界。所以他只需要出现在我需要他的时候，其余的时候他是永生的。他眼看着刺眼的金黄的夕阳遁入夜色，世界逐渐变得黯淡无光。每日都如此，每日都乐此不疲。这样做，他自己对我说，觉得自己像一个守夜人。只有太阳落下去之后的世界，才会让他觉得真实。</p><p>小叽说他没办法忘记很多事。很多小的细节，在别人的时间线上，可能就是一个瞬间。但是在他的感官上，那一个瞬间就被无限放大，直至永恒。有很多别人已经忘记的事情，永远地留在了小叽脑中，这就导致他无法忘记很多事。没法忘记，这是很痛苦的。</p><p>于是他开始努力忘记每一件想忘记的事。每次脑中空出一些空间，他就在左臂留下一个印记。终于有一天小叽成功了，他忘记了所有不想记得的事。他很高兴地跟友人讲，自己左臂上的每一道划痕，都是他忘记了一个痛苦的回忆。</p><p>最外侧的横纹，记录了最大的一次期望与失望的落差。</p><p>稍内侧的斜纹，记录了一次像六月飘落还没绽放就枯萎了的雪花一样的感情经历。</p><p>内测的竖纹，扔掉了没人穿的闲置在家的短裙之后所留。</p><p>连着竖纹的横纹，是三个送一个。</p><p>友人问，你这也没忘啊？</p><p>小叽说，是啊，可能我就是换了个方式给保存下来了。做了那么多事，把自己折腾成这个样子，可能就是想让自己从那个状态下逃出来。</p><p>“可是你这样，永远也逃不出来。”</p><p>“我知道，我如果逃不出来，就会永远这样了。”</p><blockquote><p>4月21日</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/chick_story/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
