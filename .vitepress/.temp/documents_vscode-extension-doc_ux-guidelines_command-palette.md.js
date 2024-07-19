import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_2 } from "./command-palette.DJ_vXpa0.js";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Command Palette","description":"","frontmatter":{"ContentId":"bf0d9a5e-897b-450a-adf4-3c8ca9b8e9de","DateApproved":"06/05/2024","MetaDescription":"UX guidelines for the Command Palette in a Visual Studio Code extension."},"headers":[],"relativePath":"documents/vscode-extension-doc/ux-guidelines/command-palette.md","filePath":"documents/vscode-extension-doc/ux-guidelines/command-palette.md","lastUpdated":1719210852000}');
const _sfc_main = { name: "documents/vscode-extension-doc/ux-guidelines/command-palette.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="command-palette" tabindex="-1">Command Palette <a class="header-anchor" href="#command-palette" aria-label="Permalink to &quot;Command Palette&quot;">​</a></h1><p>The <a href="/api/references/contribution-points.html#contributes.commands">Command Palette</a> is where all Commands are found. It&#39;s important that your command names are labeled appropriately so users can easily find them.</p><p><strong>✔️ Do</strong></p><ul><li>Add keyboard shortcuts where appropriate</li><li>Use clear names for commands</li><li>Group commands together in the same category</li></ul><p>❌ Don&#39;t</p><ul><li>Overwrite existing keyboard shortcuts</li><li>Use emojis in command names</li></ul><p><img${ssrRenderAttr("src", _imports_2)} alt="Command Palette"></p><p><em>This example features commands each displaying a clear <code>category</code> prefix, for example &quot;GitHub Issues&quot;.</em></p><h2 id="links" tabindex="-1">Links <a class="header-anchor" href="#links" aria-label="Permalink to &quot;Links&quot;">​</a></h2><ul><li><a href="/api/references/contribution-points.html#contributes.commands">Commands API reference</a></li><li><a href="/api/extension-guides/command.html">Commands extension guide</a></li><li><a href="https://github.com/microsoft/vscode-extension-samples/tree/main/helloworld-sample" target="_blank" rel="noreferrer">Hello World extension sample</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/ux-guidelines/command-palette.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const commandPalette = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  commandPalette as default
};
