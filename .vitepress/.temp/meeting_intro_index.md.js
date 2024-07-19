import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"自我介绍","description":"","frontmatter":{},"headers":[],"relativePath":"meeting/intro/index.md","filePath":"meeting/intro/index.md","lastUpdated":1720093064000}');
const _sfc_main = { name: "meeting/intro/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="自我介绍" tabindex="-1">自我介绍 <a class="header-anchor" href="#自我介绍" aria-label="Permalink to &quot;自我介绍&quot;">​</a></h1><blockquote><p>每次自我介绍都是即兴发挥，总觉得得写一个稿子了</p></blockquote><h2 id="_20240612-版本" tabindex="-1">20240612 版本 <a class="header-anchor" href="#_20240612-版本" aria-label="Permalink to &quot;20240612 版本&quot;">​</a></h2><p>我叫 ---，2018 年毕业于大连工业大学，计算机科学与技术专业，统招本科。目前是 [在职/离职/...] 状态。</p><p>之前主要的两份工作主要是做 to B 的业务为主。第一份工作叫互联派，是个做大学生职前教育的公司，说白了就是卖找工作的课的。开发的产品叫火箭中台，就是我们常说的内部用的后台管理系统。这个产品的业务主要是将公司内部的业务逻辑数字化，让销售、运营、教研、售后、财务等部门可以在线上协同办公，并且让数据之间产生联系。这个中台是用 vue2+element-ui 做的，我在这个项目中做后端，同时也做一些前端的替补工作。除此之外还做了一个在线表单，用来给运营部门收集客户线索用的，用了 ci + jquery。还有一个远程实习的小程序，用了 vant2 组件库。</p><p>第二份工作叫毕马威，就是常说的四大所之一。在这里我全职做前端。业务以内部项目为主，其中主要的项目叫 kcc - 毕马威智联平台，是一个公司内部交换文件和共享信息的平台，主要给审计部门使用。第二个项目叫毕马威高管研修，是个小程序，现在在微信上可以搜到。这个小程序是销售性质的卖课的，主要给市场部门使用。使用原生的小程序开发。第三个项目叫毕马威数字空间站，主要是给数字空间提供展示用。使用了 nuxt 来做 ssg。</p><p>除了这两份工作之外，出于对技术研究的爱好，我平时也做一些个人项目。技术栈上基本带 js 的都玩过一些。vue2、vue3、react、nuxt 等。后端也做过一些，做前端之前一直是做 php 的，现在后端使用 egg.js。前后端都学主要是想可以独立做一个完整的项目。除了这些项目外也有一个自己的网站，主要是做学习笔记，以及做过的成果归档。前不久刚重置过，现在是使用 vitepress。</p><p>目前是自己创业，之前开了个公司，接了两个活。一个是给国家电网做的大屏展示项目，另一个是给一个叫悦途人的户外装备公司做的官网。由于没有稳定的项目来源，还是决定出来工作。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("meeting/intro/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
