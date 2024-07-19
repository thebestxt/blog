import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/activity-bar.GBqatPbI.png";
const __pageData = JSON.parse('{"title":"Activity Bar","description":"","frontmatter":{"ContentId":"13b649f1-156f-489a-9c03-c2cff8060733","DateApproved":"06/05/2024","MetaDescription":"UX guidelines for the Activity Bar in a Visual Studio Code extension."},"headers":[],"relativePath":"documents/vscode-extension-doc/ux-guidelines/activity-bar.md","filePath":"documents/vscode-extension-doc/ux-guidelines/activity-bar.md","lastUpdated":1719210852000}');
const _sfc_main = { name: "documents/vscode-extension-doc/ux-guidelines/activity-bar.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="activity-bar" tabindex="-1">Activity Bar <a class="header-anchor" href="#activity-bar" aria-label="Permalink to &quot;Activity Bar&quot;">​</a></h1><p>The Activity Bar is a core navigation surface in VS Code. Extensions can contribute <a href="/api/ux-guidelines/views.html#view-containers">View Containers</a> to the Activity Bar that appear as Activity Bar Items. Users can drag the item to other locations like the Panel to customize their layout.</p><p><strong>✔️ Do</strong></p><ul><li>Use an icon that matches the default Activity Bar item icon style</li><li>Use a clear, obvious name for the <a href="/api/ux-guidelines/views.html#view-containers">View Container</a> associated with the item</li></ul><p><strong>❌ Don&#39;t</strong></p><ul><li>Duplicate an existing icon</li><li>Use an Activity Bar item to open a Webview Panel</li></ul><p><img${ssrRenderAttr("src", _imports_0)} alt="Example of the Activity Bar"></p><h2 id="links-resources" tabindex="-1">Links Resources <a class="header-anchor" href="#links-resources" aria-label="Permalink to &quot;Links Resources&quot;">​</a></h2><ul><li><a href="/api/references/contribution-points.html#contributes.viewsContainers">View Container contribution point</a></li><li><a href="/api/references/contribution-points.html#contributes.views">View contribution point</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/ux-guidelines/activity-bar.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const activityBar = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  activityBar as default
};
