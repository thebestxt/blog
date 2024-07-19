import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/4a9bf52d03324233ca04e8e1392e6ece.BqYsSFxi.png";
const _imports_1 = "/assets/d84d42c0dd3c41e3c5dd663fdecc2cb0.BMPGRZDq.png";
const _imports_2 = "/assets/a23448073f152213b809c37ab563eb5a.D1qim4aO.png";
const _imports_3 = "/assets/2beb919b5b77cd13f075997ccc497d03.38gBI1JK.png";
const _imports_4 = "/assets/e0620740453d743a69928a17f9fa5634.D0SBZ1w9.png";
const _imports_5 = "/assets/92c932c04b8021e34cb799e3ccf0f9a5.4qjy4Rf5.png";
const _imports_6 = "/assets/6ff2df7ea99bc451614ce34d4f57f30a.D1uCKXr5.png";
const _imports_7 = "/assets/56a32557508c82314bd420d3f792f9bd.DAg9uV1e.png";
const _imports_8 = "/assets/e046ef15f1469a0c13a2b373917f27e1.DOSblmSL.png";
const __pageData = JSON.parse('{"title":"让git push之后服务器能自动更新代码","description":"","frontmatter":{"date":"2019-03-01T00:00:00.000Z"},"headers":[],"relativePath":"archive/autopush/index.md","filePath":"archive/autopush/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/autopush/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="让git-push之后服务器能自动更新代码" tabindex="-1">让git push之后服务器能自动更新代码 <a class="header-anchor" href="#让git-push之后服务器能自动更新代码" aria-label="Permalink to &quot;让git push之后服务器能自动更新代码&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p><a href="https://mp.weixin.qq.com/s/-5DctZr9zcMw8sDj9tFwUQ" target="_blank" rel="noreferrer">原文</a></p><p>自从使用github搭建代码环境之后，就一直面临一个问题，这个问题让我觉得自己是个蠢逼。</p><p>之前的代码管理方式是在PC写了代码push到github，再在服务器上git pull。这种方式简单粗暴，但是恶心之处就是，写代码的时候需要同时开着github desktop和xshell，这边push之后还要切到另一边输入命令&quot;git pull&quot;，再等个几秒。实在是太蠢了。</p><p>后来发现github有个功能，叫webhook，直译是“网页钩子”。这个直译让我想起了多年前的“暗影袜子（shadowsocks）”…网页袜子的功能是，在git push（或者是其他git动作）之后，github会向指定的url以post的方式提交一个请求，请求内容中包含本次动作的相关信息。</p><p>webhook的设置在这里可以找到</p><p><img${ssrRenderAttr("src", _imports_0)} alt="1"></p><p><img${ssrRenderAttr("src", _imports_1)} alt="2"></p><p>于是便有了一个想法，就是使用网页袜子访问一个接口，接口的功能是执行shell命令&quot;cd /var/www/html &amp;&amp; git pull&quot;。</p><p>这个接口长这个样子</p><p>phpexec.php</p><p><img${ssrRenderAttr("src", _imports_2)} alt="3"></p><p>我试着将接口填进github 的webhook里去，执行一次push操作，于是在log文件里看到了提交上来的内容。</p><p><img${ssrRenderAttr("src", _imports_3)} alt="4"></p><p>乱七八糟的内容无所谓，今天只是想看上传成功没成功。如果日后有需要分析具体内容的时候再把数据拿出来仔细看。</p><p>但是，我查看文件有没有更新时，发现虽然push成功了，但是phpexec.php里的git pull并没有执行。</p><p>猜测是权限问题。于是各种chmod 777，还试着将apache、www等相关用户加入linux免密列表里，都没有成功。</p><p>这个问题进展到这里就被搁置了，我又在push-pull中间蠢逼了半年。今天终于又下定决心，又研究起了这个问题。</p><p>这次我想了一个新的方法。既然php执行shell这个路子走不通，就绕过去吧。新的实施方案是，直接写一个shell脚本，每隔5秒执行一次git pull，然后让这个shell脚本在后台执行。</p><p>大概搜了一下，貌似是可行的。</p><p>然后写两个shell脚本</p><p>第一个是延迟+循环的脚本</p><p><img${ssrRenderAttr("src", _imports_4)} alt="5"></p><p>第二个是git pull的脚本。</p><p><img${ssrRenderAttr("src", _imports_5)} alt="6"></p><p>这两个脚本完全可以合在一起写的，因为pull的脚本是我早就写好一直在用的，就没有重新把这一行shell命令写到另一个里（懒）。</p><p>尝试着运行这个脚本，貌似是正常运行了。</p><p><img${ssrRenderAttr("src", _imports_6)} alt="7"></p><p>现在就面临一个困境…</p><p>我tm也不能一直开着xshell啊…这跟push-pull的蠢逼模式有啥区别…</p><p>我想让shell脚本在后台运行，就算关闭了终端，程序也在后台运行着。于是我搜到了这样的命令：</p><p>nohup ~/for.sh &amp;</p><p>nohup和&amp;可以让shell命令脱离终端执行。</p><p><img${ssrRenderAttr("src", _imports_7)} alt="8"></p><p>按照提示，这条命令会在忽略所有输入的状态下执行，并将输出放在nohup.out这个文件中。</p><p>它输入输出无所谓，只要让我的每5秒一次pull的脚本在后台执行就行。</p><p>这时候我push一个文件上去，再在网页上访问，看到文件确实更新了。成功。</p><p>让服务器自动执行git pull的总结：</p><p>写一个循环pull的shell脚本。</p><p>使用nohup命令，让这个循环脚本在后台执行。</p><p>接下来是万众期待的Q&amp;A</p><p>网页袜子是啥</p><pre><code>  这可能是只符合我的特色的幽默方式，看不懂的话就理解为webhook吧。
</code></pre><p>为啥这么墨迹</p><pre><code>    要是什么事都直截了当，那这世界多无聊啊。
</code></pre><p>为啥Q&amp;A只有1</p><pre><code>    我也不知道wx这编辑器怎么编的号。
</code></pre><p><img${ssrRenderAttr("src", _imports_8)} alt="9"></p><p>这次源码太少了，甚至在截图里就包含了三四倍的源码量。所以这次你点击阅读原文，也只能跳转到我的github首页。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/autopush/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
