import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"后浪？","description":"","frontmatter":{"date":"2020-5-5"},"headers":[],"relativePath":"z/backwave/index.md","filePath":"z/backwave/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/backwave/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="后浪" tabindex="-1">后浪？ <a class="header-anchor" href="#后浪" aria-label="Permalink to &quot;后浪？&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>昨天在上飞机前(没有谢邀)看完《后浪》，心态挺好的，确实挺正能量，感觉自己赶上了好时代，何冰老师一字一句给我激得满脑子鸡血。</p><p>今早去听了一波《国际歌》，评论区有的在喊“毛爷爷我想您了”，有的在高喊人民万岁，社会主义万岁。</p><p>今天白天，发现好几个曾经特别好的上网比较早的朋友，都成了拳师。</p><p>这个拳师是我造的词，不是打女拳打男拳的那个拳师，是公知的另一个表现，甚至更公知一些。以为自己上了网懂了更多道理，忧国忧民，觉得用几句自暴自弃的话，喊出来满嘴的“垃圾国家”，就能体现出自己无比高大，至高无上。</p><p>昨天朋友圈被后浪刷屏，今天的微博和朋友圈被反向后浪充斥。自媒体和拳师和拳师创建的自媒体们认为后浪里有一些不正的三观，以及一些毒鸡汤。用一些正能量鼓励人们承认自己是韭菜，还有类似“说到最后我穷我不配”的观点。</p><p>我一开始想，人怎么能这么阴暗？打点鸡血鼓励你努力生活不好吗。这碗鸡汤你不喝就走，干嘛往里边尿尿呢？</p><p>然后就夜幕降临了。</p><p>10号发工资，先还上花呗信用卡，把房租存上，剩下的钱存起来等着干点啥。</p><p>现在生活的主旋律，基本就是借着资本们的钱，还着他们的利息。然后穷尽一生为了一套几百万的房。富的人拿着钱盖房子割韭菜，放贷收利息；穷的人一生为了一套房当一辈子社畜，借贷当韭菜被割。</p><p>这哪里社会主义了。</p><p>我仍然认可《后浪》里的鸡血。不管什么样的鸡汤，振奋人心的，正能量的，就是好的。但视频里那些年轻人的生活，也就ig夺冠跟我关系最大了。然而在这里我还是韭菜，因为我花600多块钱买了ig的冠军皮肤礼包。</p><p>去搜了听了新裤子的《你要跳舞吗》，看着挖掘机摆动身体，以及改了词的音乐，这摇滚听着真挺没态度的。可能这才是他们要的后浪该有的姿态吧。</p><p>状态挺低迷的，极地大乱斗赢了都没让我开心起来。接的外快终于做完了，还是没什么开心的。挣钱也太难了。我有什么选择的权利，我连谈恋爱都没的选。</p><p>我也不知道我今天是想说啥。我还是会向着自己想成为的那样努力，还是不会跟拳师们站在一边。我也接受德先生和赛先生迟迟没有到来甚至有可能被扼杀在路上的现实。都说“觉得它不好就去改变它”，我能力太有限了，除了打拳，什么都不能做。我还不能打拳，我要是也去打拳了，就彻底不是我了。</p><p>你要跳舞吗。我挺想跳舞的。跳舞会吵到邻居，我还是撸猫吧。</p><blockquote><p>5月5日</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/backwave/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
