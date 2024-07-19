import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"四面楚歌","description":"","frontmatter":{"date":"2014.12.18"},"headers":[],"relativePath":"z/dog_around/index.md","filePath":"z/dog_around/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/dog_around/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="四面楚歌" tabindex="-1">四面楚歌 <a class="header-anchor" href="#四面楚歌" aria-label="Permalink to &quot;四面楚歌&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>“ 我始终还是我，谁都改变不了我，我知道很多弓箭手想射下往上爬的我。当我到了山顶上头，谁都伤不了我，这些弓箭手，辛苦了你们提笔的手。我还是会把你们当朋友，因为我知道这是你们大家的工作。加油咬着苹果的狗，虽然不是我的对手还是可以成为我的狗。 ” from《四面楚歌》</p><p>我只想当一个普通人，每天学着自己想学的东西再抠抠代码。穷则独善其身，达则兼济天下，这是本来的梦想。可是还没等我达，就肩负起兼济天下的任务。一屋不扫何以扫天下，于是我开始扫这一个屋。最后我发现，人来人往其中，是连一个屋都很难扫的。</p><p>我是班长。</p><p>这个只让我高兴了没过一夜的事，如今留下的只是一个蹩脚的名称前缀。我不懂人为何要被分成三六九等，就连一个普通的学生都要被学校的形式硬生生的加上各种各样的前缀，比如“主席”“xx委”“xx长”。同样反感的事，各位同为学生，为什么加了一个名称前缀就都感觉自己吊炸天了。我当了6年的QQ群主了也没体会过权限狗到底有什么快感。本是同根生，相煎何太急。</p><p>这里到底是学场，还是官场？</p><p>大学就是各种综合能力的结合体，纯学霸和纯学渣都太偏激，不适合这种混乱的环境。走后门拖关系司空见惯，认识一个叼飞的权限狗会让一个人的b格提升一个档次。</p><p>健哥说，想当一个权限狗，首先要具备权限和狗两个条件。权限我有了，不过我还真狗不起来。我想做的只有把我自己的班带好，其余复杂繁琐的规则潜规则在我面前还是算了。</p><p>近期期末考试逼疯人，权限狗更逼人。牢骚较多，比较墨迹，叫我温妈妈也就算了。</p><p>最后送给权限狗们一段话。虽说我的好友没有他们，不过还是写出来比较舒心。</p><p>规则能战胜潜规则，学场有别于官场，学术不等于权术，风骨远胜于媚骨。</p><p>祝迷失在权限汪道路上的人们早日迷途知返，那样的话。我这里的四面楚歌也不会那么吵了。</p><blockquote><p>X.T.<br> 2014.12.18</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/dog_around/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
