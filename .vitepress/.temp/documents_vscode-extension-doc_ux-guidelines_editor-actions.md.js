import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/editor-actions.B1jGT2Ed.png";
const __pageData = JSON.parse('{"title":"Editor Actions","description":"","frontmatter":{"ContentId":"ce5c9fff-df86-454a-b4e8-4ae05c8158e2","DateApproved":"06/05/2024","MetaDescription":"UX guidelines for editor actions in a Visual Studio Code extension."},"headers":[],"relativePath":"documents/vscode-extension-doc/ux-guidelines/editor-actions.md","filePath":"documents/vscode-extension-doc/ux-guidelines/editor-actions.md","lastUpdated":1719210852000}');
const _sfc_main = { name: "documents/vscode-extension-doc/ux-guidelines/editor-actions.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="editor-actions" tabindex="-1">Editor Actions <a class="header-anchor" href="#editor-actions" aria-label="Permalink to &quot;Editor Actions&quot;">​</a></h1><p><a href="/api/references/contribution-points.html#contributes.commands">Editor actions</a> can appear in the editor toolbar. You can either add an icon as a quick action or add menu item under the overflow menu (<strong>...</strong>).</p><p><strong>✔️ Do</strong></p><ul><li>Show only when contextually appropriate</li><li>Use icons from the icon library</li><li>Use the overflow menu for secondary actions</li></ul><p>❌ Don&#39;t</p><ul><li>Add more than one icon</li><li>Add custom colors</li><li>Use emojis</li></ul><p><img${ssrRenderAttr("src", _imports_0)} alt="Editor Actions"></p><p><em>This example from the GitHub Pull Requests and Issues extension opens a diff view and only shows on files with changes.</em></p><h2 id="links" tabindex="-1">Links <a class="header-anchor" href="#links" aria-label="Permalink to &quot;Links&quot;">​</a></h2><ul><li><a href="/api/extension-guides/custom-editors.html">Custom Editor extension guide</a></li><li><a href="/api/references/contribution-points.html#contributes.customEditors">Custom Editor API reference</a></li><li><a href="https://github.com/microsoft/vscode-extension-samples/tree/main/custom-editor-sample" target="_blank" rel="noreferrer">Custom Editor extension sample</a></li><li><a href="/api/extension-guides/webview.html">Webview extension guide</a></li><li><a href="https://github.com/microsoft/vscode-extension-samples/blob/main/webview-sample" target="_blank" rel="noreferrer">Webview extension sample</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/ux-guidelines/editor-actions.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const editorActions = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  editorActions as default
};
