import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"我想我的同学们","description":"","frontmatter":{"title":"我想我的同学们","date":"2011-06-30T00:00:00.000Z"},"headers":[],"relativePath":"z/miss_classmates/index.md","filePath":"z/miss_classmates/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/miss_classmates/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="我想我的同学们" tabindex="-1">我想我的同学们 <a class="header-anchor" href="#我想我的同学们" aria-label="Permalink to &quot;我想我的同学们&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>小学之后，原本以为六年的同学，不会忘。后来，同学之间见面都不怎么说话了，好像陌生人，我才发现，世道不一样了</p><p>中学毕业了，毕业毕得很精彩。五哥六哥的，毕业那天的拥抱差点让我哭了鼻子。不为别的，就为了这三年同甘共苦的艰辛。有大爷的木讷，二伟的疯狂，三哥的der，四姐的黑，老五的坚韧，老六的长~老七的白发，老八的肥，老九……哎，他没来。回顾的差不多了。每个人的最大理想就是给期五来满一万轮。为此我给期五写了首歌（预计过两天就能发布了~）。老五身为我们的第二大扛，天天一轮湿的一轮干的，一轮澡堂子的，人家也不容易，但是他还是不哼不嚷。多么光彩的共产主义挨打精神！别人就不说了，没啥特点都。</p><p>昨天俊伟给我来了个短信，估计是群发的。主题就是说他见不到同学多苦闷，多想。我看完就心酸了。这三年，或许是太热衷与那个“她”的寻找还有在学习里奋斗的事了。忘记了这些朋友。最大的记忆也就只是打打期五，扯扯蛋，刷刷图，睡睡觉。说起来也很空虚。这不，放假了我又去补课了。有了新的一班同学，我却找不到一点从前的感觉。有他有他有她有她，可是没有他们。</p><p>我永远不会忘记，那个冬天我们成立“猛驴爆菊特战小队”，之后我就叫了“九妹”，九妹就九妹，我这人心大，就没在意。依然是每天打期五，跟老六嗨歌，学习。放假了，可我仍然每天把“啊打”挂在嘴边，因为这可能是我们唯一的回忆了。记得大噎说的那个“这么霸道呢么”成了打期五之后唯一说的话，期五也不否认。四姐比较深沉，深就不说了，主要是她很沉。还有很黑。每次想起她的黑，我总想说“哎哟，不错噢！”还有老六，这个人不简单。我们因为都是周杰伦的歌迷相识，后来因为脸同长又舒适，后来扯淡之类的，没少交往，就成了哥们之类的东西。这些人都是很值得回忆的啊…………</p><p>刚才说到扯淡的事了，说说吧还是，不能否认过去嘛~但是我不得不否认，不承认。不为别的，为了她。因为她想要清白，不想承认曾经“早恋”。我承认不承认无所谓，啥时候等她承认了，我也就默认了。也就这样了。</p><p>还有好多的哥们，都先不说了。这里主要是看了俊伟的日志有感而发。我在想，过了一个暑假，是不是思念会更深？昨天听歌，把一切的思念都想到跟我有关系，不禁神伤，又差点……</p><p>最后一句，我真的想你们了，兄弟们。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/miss_classmates/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
