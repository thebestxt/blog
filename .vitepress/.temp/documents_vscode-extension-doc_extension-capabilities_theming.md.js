import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/color-theme.BHBMwtgs.png";
const _imports_1 = "/assets/file-icon-theme.1tEh1ikm.png";
const __pageData = JSON.parse('{"title":"主题","description":"","frontmatter":{},"headers":[],"relativePath":"documents/vscode-extension-doc/extension-capabilities/theming.md","filePath":"documents/vscode-extension-doc/extension-capabilities/theming.md","lastUpdated":1719752257000}');
const _sfc_main = { name: "documents/vscode-extension-doc/extension-capabilities/theming.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="主题" tabindex="-1">主题 <a class="header-anchor" href="#主题" aria-label="Permalink to &quot;主题&quot;">​</a></h1><p>在 VS Code 中，有 3 种主题：</p><ul><li><strong>颜色主题</strong>：一组用户界面标识符和文本标识符到颜色的映射。颜色主题允许你将用户界面和字体颜色修改为你偏爱的颜色。</li></ul><ul><li><strong>文件图标主题</strong>：一组文件类型/文件名到图片的映射。文件图标在 VS Code 的用户界面的各种位置显示，例如文件浏览器、快速启动列表、编辑器标签栏。</li></ul><ul><li><strong>软件图标主题</strong>：一组在 VS Code 软件界面上的图标，例如侧边栏、活动栏、状态栏、编辑器边框等。</li></ul><h2 id="颜色主题" tabindex="-1">颜色主题 <a class="header-anchor" href="#颜色主题" aria-label="Permalink to &quot;颜色主题&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="color-theme"></p><p>如图所示，颜色主题定义了用户界面及编辑器上的高亮显示的颜色：</p><ul><li><code>colors</code> 定义了用户界面元素上的颜色。</li></ul><ul><li><code>tokenColors</code> 定义了编辑器中的颜色和样式。<a href="/documents/vscode-extension-doc/language-extensions/syntax-highlight-guide.html">语法高亮指南</a> 中对此有详细解释。</li></ul><ul><li><code>semanticTokenColors</code> 映射和 <code>semanticHighlighting</code> 配置项相同，它们都可以增强编辑器中的高亮效果。<a href="/documents/vscode-extension-doc/language-extensions/semantic-highlight-guide.html">语义高亮指南</a> 中有相关的 API。</li></ul><p>我们的其它两篇<a href="/documents/vscode-extension-doc/extension-guides/color-theme.html">颜色主题指南</a> 和 <a href="https://github.com/microsoft/vscode-extension-samples/tree/main/theme-sample" target="_blank" rel="noreferrer">颜色主题示例</a> 向你展示了如何创建一个主题。</p><h2 id="文件图标主题" tabindex="-1">文件图标主题 <a class="header-anchor" href="#文件图标主题" aria-label="Permalink to &quot;文件图标主题&quot;">​</a></h2><p>文件图标主题为你提供了如下能力：</p><ul><li>创建一个 去重的文件图标标识符 到 图片或字体图标 的映射。</li></ul><ul><li>通过文件名或文件语言类型，将文件与这些唯一的文件图标标识符相关联。</li></ul><p><a href="/documents/vscode-extension-doc/extension-guides/file-icon-theme.html">文件图标指南</a> 中讨论了如何创建一个文件图标主题。</p><p><img${ssrRenderAttr("src", _imports_1)} alt="file-icon-theme"></p><h2 id="软件图标主题" tabindex="-1">软件图标主题 <a class="header-anchor" href="#软件图标主题" aria-label="Permalink to &quot;软件图标主题&quot;">​</a></h2><p>软件图标主题让你可以：</p><p>重新定义工作区上的内建图标。例如，过滤器操作按钮、视图图标、状态栏中的图标、断点、树形文件结构和编辑器中的折叠图标等。</p><p><a href="/documents/vscode-extension-doc/extension-guides/product-icon-theme.html">软件图标指南</a> 中讨论了如何创建一个软件图标主题。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/extension-capabilities/theming.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const theming = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  theming as default
};
