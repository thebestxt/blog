import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"去年今日","description":"","frontmatter":{"date":"2017.8.6"},"headers":[],"relativePath":"z/last_year_today/index.md","filePath":"z/last_year_today/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/last_year_today/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="去年今日" tabindex="-1">去年今日 <a class="header-anchor" href="#去年今日" aria-label="Permalink to &quot;去年今日&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>去年今日，</p><p>2016年的8月6日，</p><p>我下了火车，发了提前回到大连的第一条微博。</p><p>华表被拆了，</p><p>我在华表被拆的第二天回来了。</p><p>然而跟我又有什么关系呢。<br><br></p><p>打印了一本ThinkPHP完全开发手册，</p><p>真不知道为啥我当时脑这么抽，</p><p>在互联网时代居然打印了一本纸质的开发手册。</p><p>在研究所写了两年窗口的我，</p><p>开始学PHP，然后学抓包，学TP。</p><p>原来从一张白纸学到该擦黑板，</p><p>只有一个成绩查询功能的距离。<br><br></p><p>随后入职，端茶倒水，擦屁股。<br><br></p><p>去年夏天真热，</p><p>热到咪咪嘎叫着叫着就死了。</p><p>跟标哥在寝室吃火锅 ，</p><p>怕大爷进屋收走电磁炉，就关门吃。</p><p>夏天30多度的傍晚，在寝室关门吃火锅，</p><p>胜过洗桑拿。<br><br></p><p>然后我借了一辆自行车。没买。买不起。</p><p>自己骑到夏家河，大连北站，大连火车站。</p><p>原来1小时公交的路程也就骑两个小时。</p><p>一个5s开着导航陪着我，</p><p>晚上8点出发，凌晨快1点才到寝室。<br><br></p><p>那个月我瘦了20斤。<br><br></p><p>没什么过不去的事。</p><p>也没什么事情能值得让我少吃一顿饭。</p><p>应该是我已经过了那个有点不开心就要包宿的年纪了吧。</p><p>大一那会，一周包三宿，</p><p>美好的青春献给校缘网吧和英雄联盟。</p><p>现在是美好的中年献给王者荣耀。<br><br></p><p>而后开学，迎新，露脸，借势，变彤姐，四处演讲，带孩子，监考……工作。<br><br></p><p>最多的事放在了最忙的一个学期，也是在学校三年的人生巅峰。</p><p>一直自以为有的能力也终于得到了认可。</p><p>再也不会说Leader stupid,ability useless.了，因为Leader awesome。<br><br></p><p>一年过去了。上面说的全是去年今日。<br><br></p><p>现在，就开始为明年的去年今日作序吧。<br><br></p><p>还记得年初写在孔明灯上的梦想吗。<br><br></p><blockquote><p>2016.8.6</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/last_year_today/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
