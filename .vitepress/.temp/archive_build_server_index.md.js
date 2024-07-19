import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"搭建一整套服务器","description":"","frontmatter":{"date":"2022-08-16T00:00:00.000Z"},"headers":[],"relativePath":"archive/build_server/index.md","filePath":"archive/build_server/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/build_server/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="搭建一整套服务器" tabindex="-1">搭建一整套服务器 <a class="header-anchor" href="#搭建一整套服务器" aria-label="Permalink to &quot;搭建一整套服务器&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<h2 id="硬件准备" tabindex="-1">硬件准备 <a class="header-anchor" href="#硬件准备" aria-label="Permalink to &quot;硬件准备&quot;">​</a></h2><p>主板：B310m CPU：i5 8400F 内存：2 x 8G 硬盘：240 SSD，3T HDD 电源：额定功率 200w 机箱</p><h2 id="服务器规划" tabindex="-1">服务器规划 <a class="header-anchor" href="#服务器规划" aria-label="Permalink to &quot;服务器规划&quot;">​</a></h2><p>由于使用的小米路由器，所以内网下所有设备的ip都是 192.168.31.* 。</p><h3 id="主机" tabindex="-1">主机 <a class="header-anchor" href="#主机" aria-label="Permalink to &quot;主机&quot;">​</a></h3><p>内网ip：192.168.31.50</p><ol><li>hyper-v</li><li>SMB 文件服务</li></ol><h3 id="虚拟机-1-web-服务" tabindex="-1">虚拟机 1：web 服务 <a class="header-anchor" href="#虚拟机-1-web-服务" aria-label="Permalink to &quot;虚拟机 1：web 服务&quot;">​</a></h3><p>内网ip：192.168.31.51 ssh 端口：2201</p><ol><li>nginx</li><li>php、php-fpm、swoole</li><li>node.js</li></ol><h3 id="虚拟机-2-数据库服务" tabindex="-1">虚拟机 2：数据库服务 <a class="header-anchor" href="#虚拟机-2-数据库服务" aria-label="Permalink to &quot;虚拟机 2：数据库服务&quot;">​</a></h3><p>内网ip：192.168.31.52 ssh 端口：2202</p><ol><li><p>mysql 内网端口：3306 外网端口：3000 用户名和密码：</p></li><li><p>redis 内网端口：6379 外网端口：3001 密码：</p></li><li><p>mongodb 内网端口：27017 外网端口：3002 用户名和密码：</p></li><li><p>nginx</p></li></ol><h3 id="虚拟机-3-运维服务" tabindex="-1">虚拟机 3：运维服务 <a class="header-anchor" href="#虚拟机-3-运维服务" aria-label="Permalink to &quot;虚拟机 3：运维服务&quot;">​</a></h3><p>内网ip：192.168.31.53 ssh 端口：2203</p><ol><li>gogs</li></ol><p>内网端口：3000 外网端口：3003 外网访问地址：<a href="http://gogs.xtzero.me:3003" target="_blank" rel="noreferrer">http://gogs.xtzero.me:3003</a></p><p>得建个 git 用户，git 用户密码得记。</p><ol start="2"><li><p>jenkins 内网端口：8080 外网端口：3004 外网访问地址：<a href="http://jenkins.xtzero.me:3004" target="_blank" rel="noreferrer">http://jenkins.xtzero.me:3004</a></p></li><li><p>git</p></li><li><p>nginx</p></li><li><p>java 1.8</p></li><li><p>daemonize</p></li></ol><h3 id="虚拟机-4-文档、ddns、日志" tabindex="-1">虚拟机 4：文档、ddns、日志 <a class="header-anchor" href="#虚拟机-4-文档、ddns、日志" aria-label="Permalink to &quot;虚拟机 4：文档、ddns、日志&quot;">​</a></h3><p>内网ip：192.168.31.54 ssh 端口：2204</p><ol><li>yapi</li></ol><p>内网端口：3001 外网端口：3005 外网访问地址：<a href="http://yapi.xtzero.me:3005" target="_blank" rel="noreferrer">http://yapi.xtzero.me:3005</a></p><ol start="2"><li>ddns</li><li>nginx</li><li>nodejs</li><li>日志服务（还没看）</li></ol><h3 id="虚拟机-5-邮件服务" tabindex="-1">虚拟机 5：邮件服务 <a class="header-anchor" href="#虚拟机-5-邮件服务" aria-label="Permalink to &quot;虚拟机 5：邮件服务&quot;">​</a></h3><p>内网ip：192.168.31.55 ssh 端口：2205</p><ol><li>SMTP 邮件服务（还没看）</li></ol><h2 id="实施顺序" tabindex="-1">实施顺序 <a class="header-anchor" href="#实施顺序" aria-label="Permalink to &quot;实施顺序&quot;">​</a></h2><ol><li>主机安装 windows server</li><li>主机安装 hyper-v</li><li>主机安装 SMB服务</li><li>主机安装向日葵</li><li>ddns</li><li>gogs</li><li>jenkins</li><li>mysql、redis</li><li>web 服务</li><li>剩下的随便装了</li></ol><h2 id="具体实施过程" tabindex="-1">具体实施过程 <a class="header-anchor" href="#具体实施过程" aria-label="Permalink to &quot;具体实施过程&quot;">​</a></h2><blockquote><p>等 12 月服务器到期之前实际安装的时候再记录。</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/build_server/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
