import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/2fbde99b0e7f73efe506ff3e7538c69c.BcavvwVi.png";
const _imports_1 = "/assets/f6fd8c28a19e9ec7fc5f00cf589fe588.LLPDr0Cu.png";
const _imports_2 = "/assets/f6fd8c28a19e9ec7fc5f00cf589fe588.LLPDr0Cu.png";
const _imports_3 = "/assets/6d4a3b40b96c2b18470f7bae567f25c0.C1Q3dw9i.png";
const _imports_4 = "/assets/11935261a46d6e4a56421e386dcfeddd.vnSJkpKo.png";
const __pageData = JSON.parse('{"title":"小程序开发的用户认证机制","description":"","frontmatter":{"date":"2018-05-23T00:00:00.000Z"},"headers":[],"relativePath":"archive/mpuser/index.md","filePath":"archive/mpuser/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/mpuser/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="小程序开发的用户认证机制" tabindex="-1">小程序开发的用户认证机制 <a class="header-anchor" href="#小程序开发的用户认证机制" aria-label="Permalink to &quot;小程序开发的用户认证机制&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p><a href="https://mp.weixin.qq.com/s/U5Cs8WFAm-N6t0GqsyuCgg" target="_blank" rel="noreferrer">原文</a></p><p>小程序的认证机制是，用户登录的时候会获取到一个临时登录凭证“Code”，开发者需要使用这个code在后端发包获取openid和session_key。对于我本次开发的需求，只需要openid就够了。</p><p>实施方案：</p><p>在app.js中加入登录入口(wx.login)，取到Code后发给后端获取openid。检查是否已经填写用户信息（昵称、头像、签名），如果已经填写过，则欢迎用户进入小程序；如果没有填写过，提醒用户填写。</p><p>小程序的前端代码</p><p><img${ssrRenderAttr("src", _imports_0)} alt="1"></p><p>每次登陆的话，都会产生一个session_key，本来准备使用这个当token用，但是小程序文档中提到，不应该将session_key下发到小程序。万一哪天这个key变成了重要的东西，我又得重新写登陆模块。于是，我搞了一个自己的token。</p><p><img${ssrRenderAttr("src", _imports_1)} alt="3"><img${ssrRenderAttr("src", _imports_2)} alt="2"></p><p>于是，每次进入小程序就会有登陆成功的提示了。</p><p><img${ssrRenderAttr("src", _imports_3)} alt="4"></p><p><img${ssrRenderAttr("src", _imports_4)} alt="5"></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/mpuser/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
