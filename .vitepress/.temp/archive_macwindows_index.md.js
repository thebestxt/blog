import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"MacbookPro 安装 Windows 时出现无法更新计算机的启动配置","description":"","frontmatter":{"date":"2020-02-04T01:33:38.000Z"},"headers":[],"relativePath":"archive/macwindows/index.md","filePath":"archive/macwindows/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/macwindows/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="macbookpro-安装-windows-时出现无法更新计算机的启动配置" tabindex="-1">MacbookPro 安装 Windows 时出现无法更新计算机的启动配置 <a class="header-anchor" href="#macbookpro-安装-windows-时出现无法更新计算机的启动配置" aria-label="Permalink to &quot;MacbookPro 安装 Windows 时出现无法更新计算机的启动配置&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, { format: "Y-m-d H:i:s" }, null, _parent));
  _push(`<h2 id="故障重现" tabindex="-1">故障重现 <a class="header-anchor" href="#故障重现" aria-label="Permalink to &quot;故障重现&quot;">​</a></h2><p>这个问题已经解决了，网上找了个故障时候的图</p><p><img src="https://feng-bbs-att-1255531212.image.myqcloud.com/2018/08/06/14646272_Cache_39a61aa78c0d9dcd.jpg?imageMogr2/thumbnail/960x/format/jpg/interlace/0/quality/100" alt=""></p><p>这个问题出现的时候，安装界面的分辨率都会很奇怪。整个安装界面的窗口和窗口内的文字会特别小。</p><h2 id="解决办法" tabindex="-1">解决办法 <a class="header-anchor" href="#解决办法" aria-label="Permalink to &quot;解决办法&quot;">​</a></h2><p>解决办法是换个镜像，镜像下载可以前往<a href="http://msdn.itellyou.cn/" target="_blank" rel="noreferrer">msdn itellyou</a>，下载1803版本，2019年3月的consumer edition版本。</p><p>为了省事，ed2k链接放在下边了，用迅雷一下载就好了。</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>ed2k://|file|cn_windows_10_consumer_edition_version_1803_updated_march_2019_x64_dvd_b2733175.iso|5365385216|D4746757EAB48AA1ED47EA95871667E8|/</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br></div></div><h2 id="错误解决方法" tabindex="-1">错误解决方法 <a class="header-anchor" href="#错误解决方法" aria-label="Permalink to &quot;错误解决方法&quot;">​</a></h2><p>网上说的什么去苹果官网找镜像，扯犊子呢，苹果官网会给你跳转到微软官网，你下载错了镜像还是错。</p><p>还有的说用U盘做系统，我没试过。挺好的bootcamp放着不用，自己分区。手滑了给mac分区删了亏不亏。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/macwindows/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
