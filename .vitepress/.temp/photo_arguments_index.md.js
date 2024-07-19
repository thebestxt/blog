import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/1.7kzZZdSf.png";
const _imports_1 = "/assets/2.BAGF-44t.png";
const _imports_2 = "/assets/3.iBR_xEYS.png";
const __pageData = JSON.parse('{"title":"设定参数","description":"","frontmatter":{},"headers":[],"relativePath":"photo/arguments/index.md","filePath":"photo/arguments/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "photo/arguments/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="设定参数" tabindex="-1">设定参数 <a class="header-anchor" href="#设定参数" aria-label="Permalink to &quot;设定参数&quot;">​</a></h1><p><a href="https://www.bilibili.com/video/BV1xg411g7TB?vd_source=907097ffd2cbbfe2edfd992c8d4f3dda" target="_blank" rel="noreferrer">【【从零学摄影06期】如何设定相机参数 | 相机教程】</a></p><h2 id="风光" tabindex="-1">风光 <a class="header-anchor" href="#风光" aria-label="Permalink to &quot;风光&quot;">​</a></h2><p>山脉、河流、星空等。</p><p>对焦点远且近处没景物，大光圈也可以。</p><p>拍摄丝绸状流水时，使用慢快门，三脚架，必要时用 ND 镜。</p><p><img${ssrRenderAttr("src", _imports_0)} alt=""></p><h2 id="扫街" tabindex="-1">扫街 <a class="header-anchor" href="#扫街" aria-label="Permalink to &quot;扫街&quot;">​</a></h2><p>在运动中至少 1/500 才能凝固住物体。</p><p>通常安全快门是 1/焦段。</p><p>扫街通常建议快门优先，因为光圈优先的话，相机有时候会调慢快门直到安全快门，一切特殊场景会糊。</p><p><img${ssrRenderAttr("src", _imports_1)} alt=""></p><h2 id="人像" tabindex="-1">人像 <a class="header-anchor" href="#人像" aria-label="Permalink to &quot;人像&quot;">​</a></h2><p>拍人像时最关注的是光圈，平时拍人像使用光圈优先。</p><p>夜晚拍人像使用快门优先，因为光圈优先的话用大光圈在夜晚相机会自动放慢快门速度，这时候模特一动画面就糊了。反而用快门优先，相机会为了画面亮而自动使用大光圈。ISO 开自动。</p><blockquote><p>ISO 的作用就是牺牲，ISO 的噪点后期能解决一些，但快门慢了画面糊了肯定就救不回来了。</p></blockquote><p><img${ssrRenderAttr("src", _imports_2)} alt=""></p><h2 id="光比" tabindex="-1">光比 <a class="header-anchor" href="#光比" aria-label="Permalink to &quot;光比&quot;">​</a></h2><p>背光面亮度和受光面亮度的比值。</p><p>有时暗部死黑，亮部过曝。画面中同时出现很亮或很暗，只能二选一，因为相机宽容度有限。</p><ol><li><p>拍 RAW，争取大宽容度，后期救。合成，拍个亮的拍个暗的，后期合成。</p></li><li><p>控光，用闪光灯、LED 灯，哪里暗补哪里。</p></li><li><p>主动调节主体和背景的位置和角度。例如利用路灯。</p></li><li><p>亮部和暗部放弃其一。</p></li></ol><p>例如拍夕阳时人脸暗就暗，拍逆光时背景过曝也没事。不要被死板的理论束缚住，好看才是重点。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("photo/arguments/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
