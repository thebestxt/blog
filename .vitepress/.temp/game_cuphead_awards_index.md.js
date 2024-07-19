import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
import { defineComponent, mergeProps, unref, useSSRContext } from "vue";
import { a as awards, l as levels } from "./data.Dk4_fmPJ.js";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AwardTable",
  __ssrInlineRender: true,
  setup(__props) {
    function calcNameUrl(url) {
      if (url.substring(0, 1) === "/") {
        return url;
      } else {
        return `/game/cuphead/boss/${url}/#award`;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "award-table-container" }, _attrs))}><table><tr><td>序号</td><td>奖杯名</td><td>达成条件</td><td>品级</td></tr><!--[-->`);
      ssrRenderList(unref(awards), (v, k) => {
        _push(`<!--[-->`);
        if (k === 29) {
          _push(`<tr><td colspan="4"> DLC 1 </td></tr>`);
        } else {
          _push(`<!---->`);
        }
        if (k === 41) {
          _push(`<tr><td colspan="4"> DLC 2 </td></tr>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<tr><td>${ssrInterpolate(k - 0 + 1)}</td><td>`);
        if (v.url) {
          _push(`<a${ssrRenderAttr("href", calcNameUrl(v.url))}>${ssrInterpolate(v.name)}</a>`);
        } else {
          _push(`<span>${ssrInterpolate(v.name)}</span>`);
        }
        _push(`</td><td>${ssrInterpolate(v.describe)}</td><td>${ssrInterpolate(v.level.level)}</td></tr><!--]-->`);
      });
      _push(`<!--]--></table></div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/awards/AwardTable.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AwardLevelTable",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "award-level-table-container" }, _attrs))}><table><tr><td>品级</td><td>PS 平台</td><td>NS 平台</td></tr><!--[-->`);
      ssrRenderList(unref(levels), (v, k) => {
        _push(`<tr><td>${ssrInterpolate(v.level)}</td><td>${ssrInterpolate(v.psDescribe)}</td><td>${ssrInterpolate(v.nsDescribe)}</td></tr>`);
      });
      _push(`<!--]--></table></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/awards/AwardLevelTable.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __pageData = JSON.parse('{"title":"全成就列表","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/awards/index.md","filePath":"game/cuphead/awards/index.md","lastUpdated":1717483344000}');
const __default__ = { name: "game/cuphead/awards/index.md" };
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="全成就列表" tabindex="-1">全成就列表 <a class="header-anchor" href="#全成就列表" aria-label="Permalink to &quot;全成就列表&quot;">​</a></h1><h2 id="品级说明" tabindex="-1">品级说明 <a class="header-anchor" href="#品级说明" aria-label="Permalink to &quot;品级说明&quot;">​</a></h2>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<h2 id="成就列表" tabindex="-1">成就列表 <a class="header-anchor" href="#成就列表" aria-label="Permalink to &quot;成就列表&quot;">​</a></h2>`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/awards/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  __pageData,
  _sfc_main as default
};
