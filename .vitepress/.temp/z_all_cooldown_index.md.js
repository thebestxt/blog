import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"茶凉酒寒","description":"","frontmatter":{"date":"2015.1.22"},"headers":[],"relativePath":"z/all_cooldown/index.md","filePath":"z/all_cooldown/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/all_cooldown/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="茶凉酒寒" tabindex="-1">茶凉酒寒 <a class="header-anchor" href="#茶凉酒寒" aria-label="Permalink to &quot;茶凉酒寒&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>究竟半年之前拼了命付出的高考留下了什么？</p><p>一个可以变得更废物的大学，和告诉我们“你可以比高考还拼的”。</p><p>再捋一遍感情经历吧，每次写日志不都这程序么。小学毕业之后思春喜欢了自己的同桌然后初中追了好大一阵子，最后在高中失败告终。初中追前桌一妹子，当时小孩崽子毛都不懂就知道成天对着个照片瞅啊瞅的，还整天装文艺一天一篇日志一堆废话，我居然还连更了七十多天。高一下学期才赶上时髦弄了个对象，还是老牛吃假装嫩的草——比我低一年级还比我大，后来因为中考弄成异地，苟延残喘了半年失败告终。两个月之后遇到了现任前女友，这次是一年后因高考告终。主线中间穿插着各种奇葩小插曲，比如初二那年被一个24岁住北京的老大姐相中，楞要等我大学考去北京，要是早知道北京211985大学那么多，说啥我也不敢吹牛逼答应她。高一拜理发师所赐被班里肥鱼看中然后得亏分班了要不后果不堪设想。大一还被一高二小学妹看中了后来还说怕耽误我美好的大学生活假装把我给甩了。把这一堆事串起来整个一屌丝苦比奋斗史。</p><p>都说感情那点小事什么的，下午去网吧爆满了里面的小学生都一边打联盟一边说感情，真正把感情玩明白的能有几个。</p><p>回想一年前，潜在高三水最深处的我，这个时候正在自己的小破屋里学完习呼哧带喘做仰卧起坐呢。高三那一年，真就可能是这辈子我学识最渊博的一年了。谁能记得《滕王阁序》最有名那句怎么背，等差数列求Sn有几种方法，虚拟语气那个口诀是啥来着，判断F电的方向用左手右手，炸药TNT是什么物质，双哥最有名的学习方法是哪两个……到了大学，曾经打过的千万针鸡血狗血鸭血都不复存在了。大学真是天堂——曾经我们嘲笑过的全年级最懒散的班的状态。</p><p>可是回想这些又有什么用呢。我高三一年从专科逆袭到了二本，高考在全班第三又怎样呢。除了高考，谁会在意你高中学到了什么。大学开学军训时教官的第一番话我特别喜欢，大意就是无论你高考考的如何，来到了大学，不完成军训，你也不是这个大学的学生——虽说过后明白了这是吓唬人的。</p><p>无非就是什么意思呢，曾经的辉煌不过是今朝的茶凉酒寒。</p><p>回到了母校，我发现一个连我坐的地方都没有了，门卫第一次拦住我我就明白了我跟这个学校屁关系都没有了。我读过的书吃过的饭追过的女生喊过的兄弟，从出了校门那一刻起都扯犊子了。唯一值得留恋的，这个小破城镇还是我的故乡，是那个我走之前扬言要有朝一日回来改变它的地方。走的人都是如此，都说自己会回来，永远不会离开。到头来离开了永远不会回来的都是她们。</p><p>城市就是恐慌的结合体，谈梦想不会有人说你吹牛逼的地方除了北京我还相信我的学校，因为我相信我自己终究会补上所有我吹过的牛逼。</p><p>过去的事也都不去再想了，从对她的挽回被无情驳回之后我再也不会再心软了。一大老爷们整天缅怀过去娘不娘呢。现任前女友只能变成前任前女友而不能变成现任女友，谁听说过放丢的风筝又找回来了的。</p><p>今朝茶凉酒寒豪言成笑谈。 《山水之间》</p><p>正值好友合久必分之际作文以藉之。</p><blockquote><p>X.T.<br> 2015.1.22</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/all_cooldown/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
