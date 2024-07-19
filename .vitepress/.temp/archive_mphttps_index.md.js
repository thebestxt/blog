import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/fb8658b0721d8caf4d40d97467105a90.CriA7dfD.png";
const __pageData = JSON.parse('{"title":"小程序开发 - 只能使用https接口的解决方法","description":"","frontmatter":{"date":"2018-05-23T00:00:00.000Z"},"headers":[],"relativePath":"archive/mphttps/index.md","filePath":"archive/mphttps/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/mphttps/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="小程序开发-只能使用https接口的解决方法" tabindex="-1">小程序开发 - 只能使用https接口的解决方法 <a class="header-anchor" href="#小程序开发-只能使用https接口的解决方法" aria-label="Permalink to &quot;小程序开发 - 只能使用https接口的解决方法&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p><a href="https://mp.weixin.qq.com/s/W8_TGf2SpgNm-5USD43pnQ" target="_blank" rel="noreferrer">原文</a></p><p>在微信小程序后台进行配置域名的时候我发现，域名是强制填写https的。于是上网查了一下，热心网友们告诉我，小程序的接口必须都是https的。这让我只能用http的sae怎么办。</p><p>有两种解决方案，一是继续使用sae，二是找别人家的服务。</p><p>继续使用sae环境的话，就要面临升级用户功能的问题。sae后台有写，想要配置ssl证书，需要升级企业用户，或者个人用户充值达到600元。</p><p>找别人家的服务的话，需要自己搭建服务器，搭建开发环境，搭建代码同步环境。</p><p>我先是想省钱，掏出了自己之前买的10元一个月的腾讯云学生机。然后安装wamp、给wamp打开外网访问、给wamp 的phpmyadmin打开外网访问。搭建svn环境，写svn钩子让代码可以同步到代码空间。一些都以为准备好了，80端口被iis服务占了。去任务管理器一查，system进程占用了80端口。然后又去改httpd的配置文件，不知道哪里改炸了，wamp一病不起。</p><p>于是我找到了sae工程师，麻烦他帮我查一下我离600元还差多少。万幸，差不到一半。一咬牙充了个钱。然后上传自己在腾讯云申请的免费ssl证书，完成了ssl证书的配置。</p><p>以后我的接口就可以使用https访问了。</p><p><img${ssrRenderAttr("src", _imports_0)} alt="1"></p><p>结论：充钱使你变强</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/mphttps/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
