import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_6 } from "./context-menu.aLQjWocO.js";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Context Menus","description":"","frontmatter":{"ContentId":"fdd5476c-13e2-4f78-9dd3-0157eed36a29","DateApproved":"06/05/2024","MetaDescription":"UX guidelines for using context menus in a Visual Studio Code extension."},"headers":[],"relativePath":"documents/vscode-extension-doc/ux-guidelines/context-menus.md","filePath":"documents/vscode-extension-doc/ux-guidelines/context-menus.md","lastUpdated":1719210852000}');
const _sfc_main = { name: "documents/vscode-extension-doc/ux-guidelines/context-menus.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="context-menus" tabindex="-1">Context Menus <a class="header-anchor" href="#context-menus" aria-label="Permalink to &quot;Context Menus&quot;">​</a></h1><p><a href="/api/references/contribution-points.html#contributes.menus">Menu items</a> appear in views, actions, and right-click menus. It&#39;s important that the grouping of menus remain consistent. If your extension has actions that relate to files, place your actions in the File Explorer context menu (when appropriate). If an extension has actions for certain file types, only display it for those items.</p><p><strong>✔️ Do</strong></p><ul><li>Show actions when contextually appropriate</li><li>Group similar actions together</li><li>Place large groups of actions into a submenu</li></ul><p>❌ Don&#39;t</p><ul><li>Show actions for every file without context</li></ul><p><img${ssrRenderAttr("src", _imports_6)} alt="Context Menu"></p><p><em>This example places a <strong>Copy GitHub Permalink</strong> next to the other copy commands. This action only appears on files that are from a GitHub repository.</em></p><h2 id="links" tabindex="-1">Links <a class="header-anchor" href="#links" aria-label="Permalink to &quot;Links&quot;">​</a></h2><ul><li><a href="/api/references/contribution-points.html#contributes.menus">Context Menu API reference</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/ux-guidelines/context-menus.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const contextMenus = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  contextMenus as default
};
