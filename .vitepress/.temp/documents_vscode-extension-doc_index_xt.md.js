import { useSSRContext, unref } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent } from "vue/server-renderer";
import { V as VPTeamMembers } from "./VPTeamMembers.BFGsQtKg.js";
import "./plugin-vue_export-helper.1tPrXgE0.js";
import "@vueuse/core";
const members = [
  {
    avatar: "/favicon.ico",
    name: "xt",
    title: "发起者",
    links: [
      { icon: "github", link: "https://github.com/xtzero" }
    ]
  }
];
const __pageData = JSON.parse('{"title":"关于：VS Code 插件开发文档","description":"","frontmatter":{},"headers":[],"relativePath":"documents/vscode-extension-doc/index_xt.md","filePath":"documents/vscode-extension-doc/index_xt.md","lastUpdated":1719340598000}');
const __default__ = { name: "documents/vscode-extension-doc/index_xt.md" };
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="关于-vs-code-插件开发文档" tabindex="-1">关于：VS Code 插件开发文档 <a class="header-anchor" href="#关于-vs-code-插件开发文档" aria-label="Permalink to &quot;关于：VS Code 插件开发文档&quot;">​</a></h1><h2 id="原文档地址" tabindex="-1">原文档地址 <a class="header-anchor" href="#原文档地址" aria-label="Permalink to &quot;原文档地址&quot;">​</a></h2><p><a href="https://code.visualstudio.com/api/extension-guides/overview" target="_blank" rel="noreferrer">Visual Studio Code: Extension API</a></p><h2 id="协作指南" tabindex="-1">协作指南 <a class="header-anchor" href="#协作指南" aria-label="Permalink to &quot;协作指南&quot;">​</a></h2><ol><li>Clone 项目</li><li>修改文件进行翻译</li><li>提交 Pull Request</li></ol><h2 id="翻译指南" tabindex="-1">翻译指南 <a class="header-anchor" href="#翻译指南" aria-label="Permalink to &quot;翻译指南&quot;">​</a></h2><p>文档以<code>篇</code>为单位进行翻译，翻译之前先选定一篇你想要翻译的文档。</p><p>先修改 <code>toc.json</code>，找到你想翻译的一篇文档。</p><div class="language-json vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">json</span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">{</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">    &quot;name&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&quot;Get Started&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">,</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">    &quot;area&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&quot;get-started&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">,</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">    &quot;topics&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: [</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">        [</span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&quot;Your First Extension&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">, </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&quot;/api/get-started/your-first-extension&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">],</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">        [</span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&quot;Extension Anatomy&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">, </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&quot;/api/get-started/extension-anatomy&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">],</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">        [</span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&quot;Wrapping Up&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">, </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&quot;/api/get-started/wrapping-up&quot;</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">]</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">    ]</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br></div></div><p>其中，<code>name</code>、<code>topic[0]</code>是标题，可以进行翻译。<code>area</code>、<code>topics[1]</code> 是链接地址，不要进行改动。</p><p>然后根据 <code>topics[1]</code> 找到对应的 markdown 文档，进行翻译。</p><h2 id="参与贡献者" tabindex="-1">参与贡献者 <a class="header-anchor" href="#参与贡献者" aria-label="Permalink to &quot;参与贡献者&quot;">​</a></h2><blockquote><p>加入协作后，请自行修改 <code>teamMembers.ts</code>，补充你的信息。</p></blockquote>`);
      _push(ssrRenderComponent(unref(VPTeamMembers), {
        size: "small",
        members: unref(members)
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/index_xt.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  __pageData,
  _sfc_main as default
};
