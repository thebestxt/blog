import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"12月了","description":"","frontmatter":{"date":"2019-12-1"},"headers":[],"relativePath":"z/sep2019/index.md","filePath":"z/sep2019/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/sep2019/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="_12月了" tabindex="-1">12月了 <a class="header-anchor" href="#_12月了" aria-label="Permalink to &quot;12月了&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>12月了</p><p>21世纪10年代最后一个月到了</p><p>跨世纪之后的二十年，又跨年代了</p><p>一切还是……老样子</p><p>开心的，不开心的，都有</p><p>还是在期待下雪</p><p>还是深爱着阴天</p><p>台式机真香</p><p>macOS真香</p><p>但还是想要两万2的新款macbook</p><p>没钱</p><p>没机会</p><p>没能力</p><p>沦为当代恶臭年轻人</p><p>除了梦想啥都没有</p><p>是个廉价劳动力</p><p>到了周末只想躺着吃炸串</p><p>按照思维定式</p><p>跨年要许愿，跨月要许愿</p><p>那我应该为下一个年代许愿</p><p>20年代结束的时候我已经35岁了吧</p><p>希望能做一个不那么普通的中年人</p><p>油腻无所谓</p><p>只想能保留现在的或者是更早时的创造力</p><p>以及对世界的热情</p><p>下一个十年就加油吧</p><p>下一个月也要加油。</p><blockquote><p>12月1日</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/sep2019/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
