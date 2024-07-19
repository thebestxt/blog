import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_0 } from "./walkthrough.BHWn4xd2.js";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Walkthroughs","description":"","frontmatter":{"ContentId":"e8e157c4-ac6e-4278-9994-953212a1bb88","DateApproved":"06/05/2024","MetaDescription":"UX guidelines for walkthroughs in a Visual Studio Code extension."},"headers":[],"relativePath":"documents/vscode-extension-doc/ux-guidelines/walkthroughs.md","filePath":"documents/vscode-extension-doc/ux-guidelines/walkthroughs.md","lastUpdated":1719210852000}');
const _sfc_main = { name: "documents/vscode-extension-doc/ux-guidelines/walkthroughs.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="walkthroughs" tabindex="-1">Walkthroughs <a class="header-anchor" href="#walkthroughs" aria-label="Permalink to &quot;Walkthroughs&quot;">​</a></h1><p>Walkthroughs provide a consistent experience for onboarding users to an extension via a multi-step checklist featuring rich content.</p><p><strong>✔️ Do</strong></p><ul><li>Use helpful images to add context to the current Walkthrough step.</li><li>Make sure images work across different color themes. Use SVGs with VS Code&#39;s <a href="/api/references/theme-color.html">Theme Colors</a> if possible. The <a href="https://www.figma.com/community/plugin/1218260433851630449" target="_blank" rel="noreferrer">Visual Studio Code Color Mapper</a> Figma plugin enables easy theming of SVGs.</li><li>Provide actions (for example, View all Commands) for each step. Use verbs where possible.</li></ul><p>❌ Don&#39;t</p><ul><li>Add an excessive number of steps in a single walkthrough</li><li>Add multiple walkthroughs unless absolutely necessary</li></ul><p><img${ssrRenderAttr("src", _imports_0)} alt="Example of walkthrough"></p><h2 id="links" tabindex="-1">Links <a class="header-anchor" href="#links" aria-label="Permalink to &quot;Links&quot;">​</a></h2><ul><li><a href="/api/references/contribution-points.html#contributes.walkthroughs">Walkthroughs contribution point</a></li><li><a href="https://github.com/microsoft/vscode/blob/a28eab68734e629c61590fae8c4b231c91f0eaaa/src/vs/workbench/contrib/welcomeGettingStarted/common/media/commandPalette.svg?short_path=52f2d6f#L11" target="_blank" rel="noreferrer">SVG with Theme Color CSS variable example</a></li><li><a href="https://www.figma.com/community/plugin/1218260433851630449" target="_blank" rel="noreferrer">Visual Studio Code Color Mapper</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("documents/vscode-extension-doc/ux-guidelines/walkthroughs.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const walkthroughs = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  walkthroughs as default
};
