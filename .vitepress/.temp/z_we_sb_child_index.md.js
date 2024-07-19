import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"我们还小","description":"","frontmatter":{"title":"我们还小","date":"2010-02-19T00:00:00.000Z"},"headers":[],"relativePath":"z/we_sb_child/index.md","filePath":"z/we_sb_child/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/we_sb_child/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="我们还小" tabindex="-1">我们还小 <a class="header-anchor" href="#我们还小" aria-label="Permalink to &quot;我们还小&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>我们还小。</p><p>我一直以为自己够大了，毕竟我现在都16了，算是个大孩子了吧。但是面对一些前面的事，我还是觉得自己太小。</p><p>我们还小，彼此承担不起那重大的责任。</p><p>说自己小吧，一天天的经受着命运的磨难，一天天的受老师的压迫，受家长还有这个社会的鄙视，是不是对我们这些“小孩子”太残忍了？我们还小，经受不起这太重的重量。作业一大堆，一天天的还有别的事。简直是比成人还忙！一天天的压力要有多大？？？</p><p>要是说自己大了，就更是不贴切了。大了要找个伴吧，但是在这方面，看别人是一次次的伤到，自己完全没有勇气去试试。我大了？难道这都不敢？没有这个勇气，长大之后会怎么样？如果现在不为以后找点经验，恐怕以后……但是现在要是试试了，面对的赌注将是学习的成绩还有未来。未来没了，现在试试也是胡扯！事事都是互相关联的，绕来绕去一不小心就会绕进去，没有退路，最后毁了一生。</p><p>人生就是这样，对每个人都是公平的，但是有的人鼓鼓捣捣自己就觉得不公平了。这也就是每个人叹息天不公平的原因。</p><p>记住了，我们都不是很好的，没有理由去找哪个“她”去陪你，但是有理由和她说你为什么不需要她去陪你。</p><p>记住了，我们还小，没有理由去做那些事，既然是在春天，就不要去做秋天的事。</p><p>我们……还很小。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/we_sb_child/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
