import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_0 } from "./settings.DlK5OfAE.js";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Settings","description":"","frontmatter":{"ContentId":"9f5daebb-1566-46b8-a04d-0fd6c5d4a926","DateApproved":"06/05/2024","MetaDescription":"UX guidelines for settings contributed by a Visual Studio Code extension."},"headers":[],"relativePath":"documents/vscode-extension-doc/ux-guidelines/settings.md","filePath":"documents/vscode-extension-doc/ux-guidelines/settings.md","lastUpdated":1719210852000}');
const _sfc_main = { name: "documents/vscode-extension-doc/ux-guidelines/settings.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="settings" tabindex="-1">Settings <a class="header-anchor" href="#settings" aria-label="Permalink to &quot;Settings&quot;">​</a></h1><p><a href="/api/references/contribution-points.html#contributes.configuration">Settings</a> are how a user can configure your extension. Settings can be inputs boxes, booleans, dropdowns, lists, key/value pairs. If your extension requires the user to configure specific settings, you can open the Settings UI and query your extension setting via the setting ID.</p><p><strong>✔️ Do</strong></p><ul><li>Add default values to each setting</li><li>Add clear descriptions to each setting</li><li>Link to documentation for complicated settings</li><li>Link to additional settings that are related</li><li>Link to setting IDs when needing the user to configure specific settings</li></ul><p>❌ Don&#39;t</p><ul><li>Create your own settings page/webview</li><li>Create long descriptions</li></ul><p><img${ssrRenderAttr("src", _imports_0)} alt="Settings"></p><p><em>This example links to a specific setting using the setting ID.</em></p><h2 id="links" tabindex="-1">Links <a class="header-anchor" href="#links" aria-label="Permalink to &quot;Links&quot;">​</a></h2><ul><li><a href="/api/references/contribution-points.html#contributes.configuration">Configuration contribution point</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/ux-guidelines/settings.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const settings = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  settings as default
};
