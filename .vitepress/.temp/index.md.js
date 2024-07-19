import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"TheBestXT.cc","tagline":"学习笔记以及各种记录","image":{"src":"/homepageLogo.jpg","alt":"XT"},"actions":[{"theme":"brand","text":"开始阅读","link":"/frontend/frontend/"},{"theme":"alt","text":"关于我：xt","link":"/pages/about"}]},"features":[{"title":"✨ 友情链接","details":"这里是<a class=\\"link\\" href=\\"/pages/friends\\">友情链接</a><br/>虽然我很菜，但是也希望可以和更多人交换友链。<br/>如果你想和我交换友链，请发送邮件到 <a class=\\"link\\" href=\\"mailto:xt@thebestxt.cc\\">xt@thebestxt.cc</a>"},{"title":"📃 作品站","details":"这里是我的 <a class=\\"link\\" href=\\"/pages/children\\">作品站</a><br/>虽然菜，但还没放弃创造。"},{"title":"🐱 为什么是 .cc","details":"因为 CC 是我的大白猫啦"}]},"headers":[],"relativePath":"index.md","filePath":"index.md","lastUpdated":1720289603000}');
const _sfc_main = { name: "index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
