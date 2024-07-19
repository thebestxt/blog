import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/Xnip2020-03-14_11-35-35.6B5o_QDp.png";
const __pageData = JSON.parse('{"title":"一个充满炫酷黑科技的外挂网站","description":"","frontmatter":{"date":"2020-03-14T11:27:11.000Z"},"headers":[],"relativePath":"archive/cheet_dxever/index.md","filePath":"archive/cheet_dxever/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/cheet_dxever/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="一个充满炫酷黑科技的外挂网站" tabindex="-1">一个充满炫酷黑科技的外挂网站 <a class="header-anchor" href="#一个充满炫酷黑科技的外挂网站" aria-label="Permalink to &quot;一个充满炫酷黑科技的外挂网站&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, { format: "Y-m-d H:i:s" }, null, _parent));
  _push(`<p>这个网站的成品在<a href="http://imnotncp.xtzero.me/" target="_blank" rel="noreferrer">这里</a>。</p><p>本期向你演示如何用一群菜鸡组合起来玩出花样。</p><p><strong>重要：这个属于<u>日站</u>范畴，未经允许日站属于犯法，请谨慎模仿。</strong></p><h2 id="起因" tabindex="-1">起因 <a class="header-anchor" href="#起因" aria-label="Permalink to &quot;起因&quot;">​</a></h2><p>一切的开始，始于这个页面</p><p><img${ssrRenderAttr("src", _imports_0)} alt=""></p><p>疫情期间，学校要求每个人每天都要前往这个页面上报自己的健康情况，以及有没有接触过相关敏感人员，还有体温等信息。打开页面后，首先使用自己的学号+身份证后六位登录，然后填写信息提交。</p><p>我向相关好友提及此事，好友说，我要是有了问题，还用在这填写这个吗，我早去医院了。有问题的不会填写这个，填写这个的大多都没问题。我听闻此言大受启发，决定开发一个自动上报的工具，造福大家，这样就不需要早起填写了。</p><p>然鹅整个项目只是为了学习交流而开发，并没有投入真实使用。</p><h2 id="开发准备" tabindex="-1">开发准备 <a class="header-anchor" href="#开发准备" aria-label="Permalink to &quot;开发准备&quot;">​</a></h2><p>我掐指一算，这个项目需要用到<strong>前端页面、后端接口、定时任务、数据库、短信服务</strong>。要是搁平时，可能就用正常的php、html、mysql组合了。突然意识到这次需要定时任务，需要用到linux crontab，于是决定这次使用一次php控制台。然后还懒得用框架，因为项目太小了，所以接口就用php单文件。没有框架的话就没有好用的mysql类库了，还懒得自己一遍一遍地写那个单例模式的数据库类，所以这次不用数据库了。我研究了一个文件存储数据的方式，类似于平时的日志。反正程序小，也是自己玩，怎么开心怎么做。</p><p>这玩意具体的流程是这么设计的。</p><p>先整个前端页面，让人进来填自己的用户名和密码，然后还得填手机号。填完了信息之后调一下大学印象的接口，看看登录成功没。要是登录成功了就给存到服务器上。为了体现自己这个东西的与众不同，我自动签到完得给人发个短信通知一下。再安排个定时任务，每天定时就给签了。流程上看挺简单的。</p><h2 id="准备目录结构" tabindex="-1">准备目录结构 <a class="header-anchor" href="#准备目录结构" aria-label="Permalink to &quot;准备目录结构&quot;">​</a></h2><p>我们需要这样几个目录分别做不同的事。</p><ul><li>/api 接口目录</li><li>/commandLineTools 命令行程序目录</li><li>/pages 前端页面目录</li><li>/data 存点数据啥的</li><li>/data/log 存放每次执行定时任务后的日志</li><li>/data/sysconfig 存放系统配置，这个要被gitignore忽略掉</li><li>/data/userconfig 存放用户配置，主要是用户名密码手机号啥的</li></ul><h2 id="抓包" tabindex="-1">抓包 <a class="header-anchor" href="#抓包" aria-label="Permalink to &quot;抓包&quot;">​</a></h2><p>用浏览器打开大学印象的页面，按F12，输入借到的账号，登录一波，然后控制台就显示了登录的接口。</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>Request URL: https://www.dxever.com/Wxminiprog/Disease/login</span></span>
<span class="line"><span>Request Method: POST</span></span>
<span class="line"><span>Status Code: 200 OK</span></span>
<span class="line"><span>Remote Address: 127.0.0.1:7890</span></span>
<span class="line"><span>Referrer Policy: no-referrer-when-downgrade</span></span>
<span class="line"><span>Access-Control-Allow-Headers: x-requested-with,content-type</span></span>
<span class="line"><span>Access-Control-Allow-Origin: *</span></span>
<span class="line"><span>Cache-Control: no-store, no-cache, must-revalidate, post-check=0, pre-check=0</span></span>
<span class="line"><span>Connection: keep-alive</span></span>
<span class="line"><span>Content-Type: application/json; charset=utf8</span></span>
<span class="line"><span>Date: Sat, 14 Mar 2020 14:58:52 GMT</span></span>
<span class="line"><span>Expires: Thu, 19 Nov 1981 08:52:00 GMT</span></span>
<span class="line"><span>Pragma: no-cache</span></span>
<span class="line"><span>Server: nginx</span></span>
<span class="line"><span>Status: 200 OK</span></span>
<span class="line"><span>Transfer-Encoding: chunked</span></span>
<span class="line"><span>Via: 100167</span></span>
<span class="line"><span>Accept: application/json</span></span>
<span class="line"><span>Accept-Encoding: gzip, deflate, br</span></span>
<span class="line"><span>Accept-Language: zh-CN,zh;q=0.9,en;q=0.8</span></span>
<span class="line"><span>Connection: keep-alive</span></span>
<span class="line"><span>Content-Length: 33</span></span>
<span class="line"><span>Content-Type: application/x-www-form-urlencoded</span></span>
<span class="line"><span>Cookie: PHPSESSID=896f5e9bdfeab7fe4f556f07176fa72e</span></span>
<span class="line"><span>Host: www.dxever.com</span></span>
<span class="line"><span>Origin: https://www.dxever.com</span></span>
<span class="line"><span>Referer: https://www.dxever.com/fei/delete/ncp/login.html</span></span>
<span class="line"><span>Sec-Fetch-Dest: empty</span></span>
<span class="line"><span>Sec-Fetch-Mode: cors</span></span>
<span class="line"><span>Sec-Fetch-Site: same-origin</span></span>
<span class="line"><span>User-Agent: Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1</span></span>
<span class="line"><span>X-Requested-With: XMLHttpRequest</span></span>
<span class="line"><span>studno: 16********</span></span>
<span class="line"><span>password: 123456</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br></div></div><h2 id="写接口" tabindex="-1">写接口 <a class="header-anchor" href="#写接口" aria-label="Permalink to &quot;写接口&quot;">​</a></h2><h2 id="写页面" tabindex="-1">写页面 <a class="header-anchor" href="#写页面" aria-label="Permalink to &quot;写页面&quot;">​</a></h2><h2 id="写控制台程序" tabindex="-1">写控制台程序 <a class="header-anchor" href="#写控制台程序" aria-label="Permalink to &quot;写控制台程序&quot;">​</a></h2><h2 id="配置定时任务" tabindex="-1">配置定时任务 <a class="header-anchor" href="#配置定时任务" aria-label="Permalink to &quot;配置定时任务&quot;">​</a></h2><h2 id="完事了" tabindex="-1">完事了 <a class="header-anchor" href="#完事了" aria-label="Permalink to &quot;完事了&quot;">​</a></h2></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/cheet_dxever/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
