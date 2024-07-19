import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"无标题1","description":"","frontmatter":{"date":"2015.05.01"},"headers":[],"relativePath":"z/notitle/index.md","filePath":"z/notitle/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/notitle/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="无标题1" tabindex="-1">无标题1 <a class="header-anchor" href="#无标题1" aria-label="Permalink to &quot;无标题1&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>爱犬球球逝去四年了，如果想要精确一点的话，应该还有11个小时。这一段用来纪念球球，并赞美那些像球球一样的守望者、守护者们，狗尚且有情有义，有些人……如今爱犬已经化作春泥，滋养了家里最高的那棵树，同样它也化作花香，飘向这小院的任何一个角落，像它生前那样，永远永远地守护这里。</p><p>我发现我已经没有爱码字的习惯了，所以今天长话短说。</p><p>什么文艺不文艺的，世界上根本就没有文艺这个概念，也没有文艺的人。文艺都是装出来的，而我只是那个装的比较像的人们其中之一。装的不像的都去当空间文字控了，装的比我更像的都去当作家了。真正值得敬仰的是我敬仰的那些文学家和几位国学大师。然而真正值得敬仰的大师往往没人知道，受人敬仰的往往都是三流作家和网络写手。</p><p>处对象什么的，无非就是秀秀恩爱满足装逼心里，再就是追求一些生理和身体的满足感。满嘴都在挂着爱，真正参透了爱的有几个。愿世间人对恋人都能用心去说爱，有情人更有情一些，天天说爱的多斟酌一些下爱的分量。本来古老而神圣的爱情被追求快节奏生活的现代人给谋杀了，留下的只有欲望和满足不了的利益关系。不管别人，自己心里留下一片净土就足够了。我不是什么圣人，心里装不下天地。</p><p>至于秀不秀恩爱的，我没什么好解释的。我只能保证，以后在我的空间，除了情书，这方面的东西我不会秀出来更多。爆照什么的就不用想了，我也不是爆照狗也不是流量杀手。</p><p>至于钱不钱的，参照2012年4月的一篇日志《不才之人》，我想我对钱不钱的没有过多的想说的，唯一的就是钱对我来说够花就行。第二就是钱少了不重要，钱多了花不了才是夜长梦多。如果我现在年薪二十万，我也不会去浪费什么，我只会用够用的钱去买对我有用的东西，也没追哪天一脑抽就去做一些自己觉得很有意义而别人觉得很傻逼的事，比如做慈善。</p><p>至于科研，我现在信的就是“电脑是这个时代最高级的生产力”。这句话不管哪个专家说过，反正我这句是我憋了半个月自己想出来的。有的人还停留在用电脑学习就是查查资料的思想阶段，认为电脑只是玩具，除了玩游戏说什么学习的都是扯淡。这样只能怪你家孩子玩物丧志。电脑是生产力的最好例子就是你学会了打字最少可以在家按字数赚钱了，玩明白了word至少月入八百，玩明白了ps找个影楼就能月入两千，要是再有点志向扣扣代码啥的月薪八千不是事。</p><p>至于学习，无非就是继续跟学校绕圈子，把学校玩满意了再去搞自己的学习。以后要是从事这一行的话我八成就是去技术岗了。正如诗云:</p><p>左手代码右手脚，</p><p>抠到天荒和地老。</p><p>至于过去的事，什么猫什么的，到了现在应该是一点感觉都没有了，在这还能提一下只是想到了还有这么一个人。感觉黑前任是个挺落井下石的事，但是不得不说确实痛快。至于我的前任我也不想提她什么了，谁好谁坏自己心里都有谱就行了。我觉得我做的没有错，她也会记恨我一辈子。这就是一匹布再白，滴上一滴墨水也会全完犊子的原因。</p><p>至于当官的和权限狗，实在不想多说，那些人已经病入膏肓了，就让他们自嗨至死吧。谁也救不了他们。</p><p>今后继续做我最喜欢的自己，做理科生里文科最好的那个，做文科生里代码写得最漂亮的那个，做众多权限狗中文章写的最好的那个，做普通人中最文艺的那个，做官场中最正直的那个。</p><p>唯一夜长梦多的就是，英雄联盟里小学生还是太多，段位打不上去啊。艹。</p><p>X.T.</p><p>2015.05.01</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/notitle/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
