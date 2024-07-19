import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"加试前夜","description":"","frontmatter":{"title":"加试前夜","date":"2011-05-19T00:00:00.000Z"},"headers":[],"relativePath":"z/before_add_test/index.md","filePath":"z/before_add_test/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/before_add_test/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="加试前夜" tabindex="-1">加试前夜 <a class="header-anchor" href="#加试前夜" aria-label="Permalink to &quot;加试前夜&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>明天加试，思考了很多。去年的这个时候，天气很热，我穿着大半袖子，靠在门边，跟同桌高歌《面具》，看着初三学哥学姐沸沸扬扬迎接理化加试。今年，轮到我们了，天气不热，我依然半袖，窗边，拿着复习资料，画着表格、电路图，算计着有4/15的倒霉率。担心酸碱烧手，担心硫酸入眼。猜测着监考老师的性格，告诫着自己明天不要紧张。花花白天来电话说她满分了，我更有压力。不为别的，国际酒店吃一顿可不是说玩的。窗外月亮黯淡，星星没几个。凉风一阵一阵，爽快之极，不知明天是否还能如此。夜深了，人静了。蛋琪的手机也许欠费了。欲自语，恐惊父母。情绪压抑，无限惆怅。这算是我第一次怕考试吧？不算，这不是怕，只是中考压抑的时间太长了。还有34天了吧？或许那个时候就会有个结果了。十年的寒窗，终归有个结束吧。是失败还是成功？败，则再忍受小怪的“可爱”；成，则去追求我的未来。暑假，我等了3年。会不会真的降临？我等待。凉风再次吹来，我回顾这辛苦的三年。有可恶老陈的压迫，有金般稳定且价值昂贵的兄弟，还有已逝去的与“她”在一起的时光。没有惋惜，只有对未知探索的激情。或许我在尽致地体味生活吧。扯远了。安静的夜晚会引人深思。明天加试，15分的中考分。加试白给的45分，能不能满分看明天了。祈祷，加油，打气。鼓励鼓励自己：i believe myself i can do.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/before_add_test/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
