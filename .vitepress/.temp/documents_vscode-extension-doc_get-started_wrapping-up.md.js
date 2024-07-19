import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"总结","description":"","frontmatter":{"ContentId":"a15875fa-19b5-4c11-8903-864af133ce57","DateApproved":"06/05/2024","MetaDescription":"Next steps to take after studying the Getting Started section"},"headers":[],"relativePath":"documents/vscode-extension-doc/get-started/wrapping-up.md","filePath":"documents/vscode-extension-doc/get-started/wrapping-up.md","lastUpdated":1719340598000}');
const _sfc_main = { name: "documents/vscode-extension-doc/get-started/wrapping-up.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="总结" tabindex="-1">总结 <a class="header-anchor" href="#总结" aria-label="Permalink to &quot;总结&quot;">​</a></h1><p>在<a href="/documents/vscode-extension-doc/get-started/your-first-extension.html">起步：第一个插件</a>中，你学习了如何创建、运行、调试一个插件。在<a href="/documents/vscode-extension-doc/get-started/extension-anatomy.html">插件结构解析</a>中，你学习了 VS Code 插件的基本概念。然而，我们只窥见了冰山一角。这里有一些学习路径建议，你可以按照这个路径来学习开发 VS Code 插件。</p><h2 id="插件功能" tabindex="-1">插件功能 <a class="header-anchor" href="#插件功能" aria-label="Permalink to &quot;插件功能&quot;">​</a></h2><p>在这部分，我们将 <a href="/documents/vscode-extension-doc/references/vscode-api.html">VS Code API</a> 和 <a href="/documents/vscode-extension-doc/references/contribution-points.html">Contribution 配置项</a> 分割为了多个类别，每一部分都配有简短的描述，描述了你的插件应该实现哪些功能。通过查看 <a href="/documents/vscode-extension-doc/references/vscode-api.html">VS Code API</a> 来验证你的插件创意是否可行，或者是阅读 <a href="/documents/vscode-extension-doc/extension-capabilities/overview.html">插件功能</a> 来思考一些新的插件创意。</p><h2 id="指南与示例" tabindex="-1">指南与示例 <a class="header-anchor" href="#指南与示例" aria-label="Permalink to &quot;指南与示例&quot;">​</a></h2><p>我们有一个很好的示例插件集合，你可以从中参考。其中一些会有详细的指南以及源码讲解。你可以在 <a href="/documents/vscode-extension-doc/extension-guides/overview.html">插件指南</a> 或是 <a href="https://github.com/microsoft/vscode-extension-samples" target="_blank" rel="noreferrer">vscode-extension-samples</a> 仓库中找到全部的示例和指南。</p><h2 id="用户体验指南" tabindex="-1">用户体验指南 <a class="header-anchor" href="#用户体验指南" aria-label="Permalink to &quot;用户体验指南&quot;">​</a></h2><p>为了让你的插件能更适配 VS Code 的用户界面，请参考 <a href="/documents/vscode-extension-doc/ux-guidelines/overview.html">用户体验指南</a>，你可以从中学习到创建一个插件的界面的最佳实践，以及为了创建更好的 VS Code 工作流而定下的公约。</p><h2 id="测试和发布" tabindex="-1">测试和发布 <a class="header-anchor" href="#测试和发布" aria-label="Permalink to &quot;测试和发布&quot;">​</a></h2><p>这部分包含了一些主题，可以帮助你开发高质量的 VS Code 插件。例如你可以学习</p><ul><li>如何为你插件添加 <a href="/documents/vscode-extension-doc/working-with-extensions/testing-extension.html">集成测试</a>。</li></ul><ul><li>如何<a href="/documents/vscode-extension-doc/working-with-extensions/publishing-extension.html">发布你的插件</a>到 VS Code <a href="https://marketplace.visualstudio.com/" target="_blank" rel="noreferrer">市场</a>。</li></ul><ul><li>如何为你的插件配置<a href="/documents/vscode-extension-doc/working-with-extensions/continuous-integration.html">持续集成(CI)</a>。</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/get-started/wrapping-up.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const wrappingUp = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  wrappingUp as default
};
