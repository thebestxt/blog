import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/d467d2c14dcfc4f7003fd69dd999cf76.B2L-Yl9r.png";
const _imports_1 = "/assets/9c1f9e73f19bc5e89c21fabad6081759.BykythCP.png";
const _imports_2 = "/assets/eadb2228ce65fc5f6198f3050e4a8e8b.Dy9s6OQX.png";
const _imports_3 = "/assets/f8f6f4ce6a17e74dd00e62293e2ae5ec.D4WG1bZ4.png";
const _imports_4 = "/assets/28ac1a308bbe467fb720aa03d3366bf5.uPtqkSRz.png";
const _imports_5 = "/assets/dd06ee2c4c18ec6d5005882929b7f2d7.dFlKutYL.png";
const _imports_6 = "/assets/115f211c7cba90b3529e5764ee510fe7.0yV3NfkD.png";
const _imports_7 = "/assets/d9dd58b993d2d8414a9de2cb365d61f8.gcKHfMQ0.png";
const _imports_8 = "/assets/fcc3c0e5095308ed7fbde9c7badb7c98.DNVz-1iZ.png";
const _imports_9 = "/assets/8b61bc221a8ede4c9e83b57d06ccfd3b.BmlkOpAC.png";
const __pageData = JSON.parse('{"title":"有哪些诡异的php代码风格","description":"","frontmatter":{"date":"2018-04-17T00:00:00.000Z"},"headers":[],"relativePath":"archive/surprisephp/index.md","filePath":"archive/surprisephp/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/surprisephp/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="有哪些诡异的php代码风格" tabindex="-1">有哪些诡异的php代码风格 <a class="header-anchor" href="#有哪些诡异的php代码风格" aria-label="Permalink to &quot;有哪些诡异的php代码风格&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p><a href="https://mp.weixin.qq.com/s/6kl5sDGMKdxuCv8l7PQYpQ" target="_blank" rel="noreferrer">原文</a></p><p>一、为了写更少的代码</p><p>笔者（我，本人，在下，人家）在开发中，一直在探索诡异与新奇的代码风格。致力于同样的功能使用更少的代码实现，为自己省ATP，为服务器省代码空间，为老板省钱。</p><p>出自于我手中，最经典的一句当然就是将</p><p><img${ssrRenderAttr("src", _imports_0)} alt="1"></p><p>写成</p><p><img${ssrRenderAttr("src", _imports_1)} alt="2"></p><p>还有其他一些神奇的代码，比如在判断的同时进行赋值，方便判断成功后继续使用。例如将</p><p><img${ssrRenderAttr("src", _imports_2)} alt="3"></p><p>写成</p><p><img${ssrRenderAttr("src", _imports_3)} alt="4"></p><p>在长期的使用thinkphp框架的过程中，深深地体会到，自己没有使用到这个框架的精髓。从来都是一个模块下分Controller和Model，然后来了一个功能A，就建一个AController和一个AModel，一点新意都没有。</p><p>倒不是说这样写就是错了。就算完全抛弃Model，把所有代码写到Controller中，都是正确的，因为代码可以运行，前端可以拿到数据。但如果把所有代码都写到Model中就不一样了，这么写的都是傻逼。</p><p>二、控制器与模型分离写法</p><p>后来我的代码发展出了另外一种风格。假设我们有两个模块，分别是</p><ul><li><p>Backstage（后台管理系统）</p></li><li><p>Moment（帖子模块）</p></li></ul><p>帖子模块中一切正常。现在有一个新的业务需求，就是需要在后台管理系统中可以对帖子进行管理。</p><p>按照之前的架构，就在Backstage模块中建立一个MomentController和MomentModel，然后分别写代码，这都没有问题。新的架构是，在Backstage\\Controller中写MomentController，在Moment\\Model中写BackstageModel。因为控制器是与前端交流的，这个功能在接口上属于Backstage。但模型属于后端，是与数据库交流的，在模型上这个功能属于Moment。所以采取了这样分开写的方式。</p><p>在功能出问题的时候，根据错误信息，大致可以断定是控制器出现错误还是后端逻辑又或者是数据库方向出现错误，根据这个架构，可以很快找到出错位置。</p><p>在这个架构使用了快半年的时候，代码又混成了一锅粥。虽然还是可以debug，但很明显，当初的架构并没有起多大作用。</p><p>这只是又一个“我的代码风格很诡异”的例子。</p><p>三、人名水果名各种名命名法</p><p>再举一个更诡异的例子。</p><p>在早期刚学会写php的时候，写程序的时候总是步步为营。说白了就是每一步程序都要声明一个变量。因为每一步都有可能出bug，所以对自己很不自信，声明很多变量，就是为了方便出bug的时候下断点。</p><p>变量多了，就不知道怎么起名了。于是，英语书上的人名、水果名等等就都出现在了我这一篇代码中：</p><p><img${ssrRenderAttr("src", _imports_4)} alt="5"></p><p>四、用无聊的写法来打发无聊的编码时光</p><p>下面是老夫年轻时候写的软件测试实验的代码。</p><p><img${ssrRenderAttr("src", _imports_5)} alt="6"></p><p>做实验的时光真的很无聊，这种无聊的时间，谁能做得有趣，那才真的有意义。</p><p><img${ssrRenderAttr("src", _imports_6)} alt="7"></p><p>还有人生巅峰连6个表，注释明显是在向老板亮剑。</p><p><img${ssrRenderAttr("src", _imports_7)} alt="8"></p><p>还有可怜巴巴的向老板亮剑版本。</p><p>五、每个注释都是一个故事</p><p>话说程序员都讨厌两件事：</p><ol><li><p>写注释</p></li><li><p>同事不写注释</p></li></ol><p>我可能是一个假程序员吧。</p><p>我就特别爱写注释，而且写起来注释乐此不疲。我觉得注释简直是程序员界的福音。你能想象得到，从同事手里拿来一整篇诡异的代码（比如我写的），然后一行注释没有，整篇代码就像圣经一样摆在眼前，是什么感受么？我感受过，我不想看，我跟老板说，我不看别人代码，我选择重写。</p><p>在我们最新版的代码架构中，Application目录下会有一个Template模块，这个模块时不允许任何人编写的。这个模块中存放的是模板。每次需要建立新的模块，都只要复制这个文件夹，再改名就可以了。</p><p>在新的代码架构中，我规定任何一个模块都要有一个readme文件，以便别人查询。这个提议也得到了另外一个后端的认可，并且没有拿泰拳打我。因为Template也是一个模块，所以在Template下也会有一个readme，里面写了如何使用这个模板模块。</p><p><img${ssrRenderAttr("src", _imports_8)} alt="9"></p><p>在Thinkphp框架中，每一个Controller下的方法，都对应一个前端所需要的接口。因为还要写接口文档，所以我干脆选择把注释写得干净利落。比如下面这张图。</p><p><img${ssrRenderAttr("src", _imports_9)} alt="10"></p><p>这样写完全部注释，就可以直接复制到接口文档里了。</p><p>所以，一个好的文档规范，真的可以增加团队协作的效率。</p><p>作为一个前后端都写的人，表示就算不团队协作，有接口文档给自己用也很舒服啊。</p><p>六、php 的面向对象代码风格</p><p>最近正在尝试一种新的风格。既然php是面向对象的语言，而Thinkphp正是利用了这个特点才得以实现。那我们干嘛不善加利用这个特点呢。</p><p>为了体现这一部分的重要性，我把这一部分的内容单独写成另一篇文章，与这篇娱乐文章一起发。</p><p>所以，见下篇文章。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/surprisephp/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
