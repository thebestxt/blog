import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"从头搭建一个个人博客","description":"","frontmatter":{"date":"2019-07-07T15:35:57.000Z"},"headers":[],"relativePath":"archive/buildblog/index.md","filePath":"archive/buildblog/index.md","lastUpdated":1714979866000}');
const _sfc_main = { name: "archive/buildblog/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="从头搭建一个个人博客" tabindex="-1">从头搭建一个个人博客 <a class="header-anchor" href="#从头搭建一个个人博客" aria-label="Permalink to &quot;从头搭建一个个人博客&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<h2 id="写在前面" tabindex="-1">写在前面 <a class="header-anchor" href="#写在前面" aria-label="Permalink to &quot;写在前面&quot;">​</a></h2><p>这篇文章主要讲解<strong>搭建博客</strong>，以下是本文的前提或默认条件：</p><ol><li>读者没有任何搭建博客相关经验</li><li>读者使用MacOS操作系统</li></ol><blockquote><p>对于linux与windows的读者，我会尽力给出对应的解决方案</p></blockquote><ol start="3"><li>读者有服务器部署相关经验，或者是已经有了自己的服务器</li></ol><blockquote><p>如果你没有自己的服务器，你看了文章后也会有一个只能在本地运行的博客。服务器部署相关内容很容易就可以学会。</p><p>如果读者具备自己的服务器，那我们同样默认你已经安装了<code>php</code>和<code>apache</code>环境。这个环境要求不重要，它只与<code>8.php+github实现自动部署</code>有关。</p></blockquote><ol start="4"><li>读者会使用命令行</li></ol><blockquote><p>这个是必要条件，如果还没有接受命令行的这种使用方式，建议先进行相关学习，再来进行尝试搭建博客。如果读者会使用命令行，那我希望你会使用iterm2 + oh-my-zsh来进行接下来的内容。</p></blockquote><p>今天的文章包含：</p><ol><li>安装node.js</li><li>安装hexo-cli</li><li>生成博客</li><li>配置hexo站点信息和主题</li><li>第一次部署到服务器</li><li>php+github实现自动部署</li></ol><h2 id="正文" tabindex="-1">正文 <a class="header-anchor" href="#正文" aria-label="Permalink to &quot;正文&quot;">​</a></h2><h3 id="安装node-js" tabindex="-1">安装node.js <a class="header-anchor" href="#安装node-js" aria-label="Permalink to &quot;安装node.js&quot;">​</a></h3><p><code>node.js</code>是一个使用<code>JavaScript</code>进行编程的后端语言，安装<code>node.js</code>的同时会附带node的包管理工具<code>npm</code>。我们需要使用<code>npm</code>来安装相关需要的程序，所以安装<code>node.js</code>是必经之路。</p><p>我们前往<code>node.js</code>的<a href="http://nodejs.cn/download/" target="_blank" rel="noreferrer">官网</a>，下载对应系统的安装包，下载完毕后进行安装。</p><p>安装成功后打开终端，输入</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>➜  ~ npm -v</span></span>
<span class="line"><span>6.9.0</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br></div></div><p>我们可以看到当前的npm版本号，这说明已经安装成功了。</p><h3 id="安装hexo-cli" tabindex="-1">安装hexo-cli <a class="header-anchor" href="#安装hexo-cli" aria-label="Permalink to &quot;安装hexo-cli&quot;">​</a></h3><p><code>hexo</code>是一个博客系统，<a href="https://hexo.io/zh-cn/docs/" target="_blank" rel="noreferrer">这里</a>是它的官网。它借助npm的功能来构建一个静态的博客系统，用户只需要掌握npm相关的原理，即可搭建一个个人博客。<code>hexo-cli</code>是<code>hexo</code>的命令行工具，有了它就可以在命令行操作博客。</p><p>首先我们使用npm来安装<code>hexo-cli</code>。</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>➜  ~ npm install hexo-cli</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br></div></div><p>提示成功后，我们使用</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>➜  ~ hexo -v</span></span>
<span class="line"><span>hexo-cli: 2.0.0</span></span>
<span class="line"><span>os: Darwin 18.6.0 darwin x64</span></span>
<span class="line"><span>node: 12.5.0</span></span>
<span class="line"><span>v8: 7.5.288.22-node.14</span></span>
<span class="line"><span>uv: 1.29.1</span></span>
<span class="line"><span>zlib: 1.2.11</span></span>
<span class="line"><span>brotli: 1.0.7</span></span>
<span class="line"><span>ares: 1.15.0</span></span>
<span class="line"><span>modules: 72</span></span>
<span class="line"><span>nghttp2: 1.38.0</span></span>
<span class="line"><span>napi: 4</span></span>
<span class="line"><span>llhttp: 1.1.4</span></span>
<span class="line"><span>http_parser: 2.8.0</span></span>
<span class="line"><span>openssl: 1.1.1c</span></span>
<span class="line"><span>cldr: 35.1</span></span>
<span class="line"><span>icu: 64.2</span></span>
<span class="line"><span>tz: 2019a</span></span>
<span class="line"><span>unicode: 12.1</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br></div></div><p>来查看当前的<code>hexo</code>版本。这代表我们已经安装成功了。</p><h3 id="生成博客" tabindex="-1">生成博客 <a class="header-anchor" href="#生成博客" aria-label="Permalink to &quot;生成博客&quot;">​</a></h3><p>我们前往想要搭建博客的磁盘，创建一个博客。</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>➜  ~ cd /Volumes/Code</span></span>
<span class="line"><span>➜  Code hexo init hexoblog1</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br></div></div><p><code>hexo</code>会从github仓库中下载最新的博客模板，并尝试使用npm来构建它。成功后命令行会提示</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>   ╭────────────────────────────────────────────────────────────────╮</span></span>
<span class="line"><span>   │                                                                │</span></span>
<span class="line"><span>   │       New minor version of npm available! 6.9.0 → 6.10.0       │</span></span>
<span class="line"><span>   │   Changelog: https://github.com/npm/cli/releases/tag/v6.10.0   │</span></span>
<span class="line"><span>   │               Run npm install -g npm to update!                │</span></span>
<span class="line"><span>   │                                                                │</span></span>
<span class="line"><span>   ╰────────────────────────────────────────────────────────────────╯</span></span>
<span class="line"><span></span></span>
<span class="line"><span>INFO  Start blogging with Hexo!</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br></div></div><p>前往初始化成功的博客目录，会看到已经生成好了一部分文件</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>➜  Code cd hexoblog1</span></span>
<span class="line"><span>➜  hexoblog1 ls</span></span>
<span class="line"><span>_config.yml       package-lock.json scaffolds         themes</span></span>
<span class="line"><span>node_modules      package.json      source</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br></div></div><p>我们输入命令</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>➜  hexoblog1 hexo s -p 1234</span></span>
<span class="line"><span>INFO  Start processing</span></span>
<span class="line"><span>INFO  Hexo is running at http://localhost:1234 . Press Ctrl+C to stop.</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br></div></div><blockquote><p>这里的 -p 1234是指定了端口号，因为写文章的时候默认端口4000被占用了。</p></blockquote><p>来运行博客。点击命令行中的地址，访问生成好的默认博客。</p><p>这代表我们已经成功构建了博客。</p><h3 id="配置hexo站点信息和主题" tabindex="-1">配置hexo站点信息和主题 <a class="header-anchor" href="#配置hexo站点信息和主题" aria-label="Permalink to &quot;配置hexo站点信息和主题&quot;">​</a></h3><p><code>hexo</code>配置信息存放在<code>/_config.yml</code>文件中，具体的配置项可以参考<a href="https://hexo.io/zh-cn/docs/configuration" target="_blank" rel="noreferrer">hexo官方的配置文档</a>。根据自己的需要，我的配置文件写成</p><div class="language-yml vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">yml</span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Hexo Configuration</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## Docs: https://hexo.io/docs/configuration.html</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## Source: https://github.com/hexojs/hexo/</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Site</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">title</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">xtzero</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">subtitle</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">xt</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">description</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">从前从前，有个人爱你很久</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">keywords</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">xt zero</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">author</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">xt</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">language</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">zh_cn</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">timezone</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># URL</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## If your site is put in a subdirectory, set url as &#39;http://yoursite.com/child&#39; and root as &#39;/child/&#39;</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">url</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">/</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">root</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">/</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">permalink</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">:year/:month/:day/:title/</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">permalink_defaults</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Directory</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">source_dir</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">source</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">public_dir</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">public</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">tag_dir</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">tags</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">archive_dir</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">archives</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">category_dir</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">categories</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">code_dir</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">downloads/code</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">i18n_dir</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">:lang</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">skip_render</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Writing</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">new_post_name</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">:title.md</span><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"> # File name of new posts</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">default_layout</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">post</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">titlecase</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">false</span><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"> # Transform title into titlecase</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">external_link</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">true</span><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"> # Open external links in new tab</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">filename_case</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">0</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">render_drafts</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">false</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">post_asset_folder</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">true</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">relative_link</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">false</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">future</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">true</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">highlight</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">  enable</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">true</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">  line_number</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">true</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">  auto_detect</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">false</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">  tab_replace</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Home page setting</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># path: Root path for your blogs index page. (default = &#39;&#39;)</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># per_page: Posts displayed per page. (0 = disable pagination)</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># order_by: Posts order. (Order by date descending by default)</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">index_generator</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">  path</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">&#39;&#39;</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">  per_page</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">10</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">  order_by</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">-date</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Category &amp; Tag</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">default_category</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">uncategorized</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">category_map</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">tag_map</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Date / Time format</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## Hexo uses Moment.js to parse and display date</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## You can customize the date format as defined in</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## http://momentjs.com/docs/#/displaying/format/</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">date_format</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">YYYY-MM-DD</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">time_format</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">HH:mm:ss</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Pagination</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## Set per_page to 0 to disable pagination</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">per_page</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#005CC5", "--shiki-dark": "#79B8FF" })}">10</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">pagination_dir</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">page</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Extensions</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## Plugins: https://hexo.io/plugins/</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## Themes: https://hexo.io/themes/</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">theme</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">: </span><span style="${ssrRenderStyle({ "--shiki-light": "#032F62", "--shiki-dark": "#9ECBFF" })}">Chic</span></span>
<span class="line"></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}"># Deployment</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#6A737D", "--shiki-dark": "#6A737D" })}">## Docs: https://hexo.io/docs/deployment.html</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">deploy</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span>
<span class="line"><span style="${ssrRenderStyle({ "--shiki-light": "#22863A", "--shiki-dark": "#85E89D" })}">  type</span><span style="${ssrRenderStyle({ "--shiki-light": "#24292E", "--shiki-dark": "#E1E4E8" })}">:</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br><span class="line-number">63</span><br><span class="line-number">64</span><br><span class="line-number">65</span><br><span class="line-number">66</span><br><span class="line-number">67</span><br><span class="line-number">68</span><br><span class="line-number">69</span><br><span class="line-number">70</span><br><span class="line-number">71</span><br><span class="line-number">72</span><br><span class="line-number">73</span><br><span class="line-number">74</span><br><span class="line-number">75</span><br><span class="line-number">76</span><br><span class="line-number">77</span><br><span class="line-number">78</span><br><span class="line-number">79</span><br><span class="line-number">80</span><br><span class="line-number">81</span><br></div></div><p>其中有一行</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>theme: Chic</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br></div></div><p>是指定了主题为<code>Chic</code>。<code>hexo</code>官方的主题站是:<a href="https://hexo.io/themes/" target="_blank" rel="noreferrer">https://hexo.io/themes/</a>，你可以在这里找到想要的主题。以安装<code>Chic</code>主题为例，我们从hexo主题站跳转前往该主题的github首页，下载主题的文件，放在<code>/themes</code>文件夹下，在配置文件中修改theme参数为<code>Chic</code>。打开主题文件夹下的配置文件<code>/themes/Chic/_confid.yml</code>，根据需要，修改为</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span># html lang</span></span>
<span class="line"><span>language: zh</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Header</span></span>
<span class="line"><span>navname: XTZERO</span></span>
<span class="line"><span></span></span>
<span class="line"><span># navigatior items</span></span>
<span class="line"><span>nav:</span></span>
<span class="line"><span>  首页: /</span></span>
<span class="line"><span>  文章: /archives</span></span>
<span class="line"><span>  分类: /category</span></span>
<span class="line"><span>  标签: /tag</span></span>
<span class="line"><span>  作品站: /children</span></span>
<span class="line"><span>  README: /about</span></span>
<span class="line"><span></span></span>
<span class="line"><span># favicon</span></span>
<span class="line"><span>favicon: https://tvax4.sinaimg.cn/crop.0.0.1080.1080.180/e9021108ly8g2qxtpraroj20u00u0ade.jpg</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Profile</span></span>
<span class="line"><span>nickname: xt</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### this variable is MarkDown form.</span></span>
<span class="line"><span>description: 从前从前，有个人爱你很久.</span></span>
<span class="line"><span>avatar: https://tvax4.sinaimg.cn/crop.0.0.1080.1080.180/e9021108ly8g2qxtpraroj20u00u0ade.jpg</span></span>
<span class="line"><span></span></span>
<span class="line"><span># main menu navigation</span></span>
<span class="line"><span>## links key words should not be changed.</span></span>
<span class="line"><span>## Complete url after key words.</span></span>
<span class="line"><span>## Unused key can be commented out.</span></span>
<span class="line"><span>links:</span></span>
<span class="line"><span>  #  Blog: /</span></span>
<span class="line"><span>  #  Category:</span></span>
<span class="line"><span>  #  Tags:</span></span>
<span class="line"><span>  Link: http://xtzero.me</span></span>
<span class="line"><span>  #  Resume:</span></span>
<span class="line"><span>  #  Publish:</span></span>
<span class="line"><span>  #  Trophy:</span></span>
<span class="line"><span>  #  Gallary:</span></span>
<span class="line"><span>  #  RSS:</span></span>
<span class="line"><span>  #  AliPay:</span></span>
<span class="line"><span>  #  ZhiHu:</span></span>
<span class="line"><span>  #  LinkedIn:</span></span>
<span class="line"><span>  #  FaceBook:</span></span>
<span class="line"><span>  #  Twitter:</span></span>
<span class="line"><span>  #  Skype:</span></span>
<span class="line"><span>  #  CodeSandBox:</span></span>
<span class="line"><span>  #  CodePen:</span></span>
<span class="line"><span>  #  Sketch:</span></span>
<span class="line"><span>  #  Gitlab:</span></span>
<span class="line"><span>  #  Dribble:</span></span>
<span class="line"><span>  #  Instagram:</span></span>
<span class="line"><span>  #  Reddit:</span></span>
<span class="line"><span>  #  YouTube:</span></span>
<span class="line"><span>  #  QQ:</span></span>
<span class="line"><span>  Weibo: https://weibo.com/xtzero2</span></span>
<span class="line"><span>  #  WeChat:</span></span>
<span class="line"><span>  Github: https://github.com/xtzero</span></span>
<span class="line"><span></span></span>
<span class="line"><span># how links show: you have 2 choice--text or icon.</span></span>
<span class="line"><span>links_text_enable: false</span></span>
<span class="line"><span>links_icon_enable: true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Post page</span></span>
<span class="line"><span>## Post_meta</span></span>
<span class="line"><span>post_meta_enable: true</span></span>
<span class="line"><span></span></span>
<span class="line"><span>post_author_enable: true</span></span>
<span class="line"><span>post_date_enable: true</span></span>
<span class="line"><span>post_category_enable: true</span></span>
<span class="line"><span>## Post copyright</span></span>
<span class="line"><span>post_copyright_enable: false</span></span>
<span class="line"><span></span></span>
<span class="line"><span>post_copyright_author_enable: false</span></span>
<span class="line"><span>post_copyright_permalink_enable: false</span></span>
<span class="line"><span>post_copyright_license_enable: false</span></span>
<span class="line"><span>post_copyright_license_text: Copyright (c) 2019 &lt;a href=&quot; &quot;&gt;CC-BY-NC-4.0&lt;/a &gt; LICENSE</span></span>
<span class="line"><span>post_copyright_solgan_enable: false</span></span>
<span class="line"><span>post_copyright_solgan_text: 从前从前，有个人爱你很久</span></span>
<span class="line"><span>## toc</span></span>
<span class="line"><span>post_toc_enable: true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Page</span></span>
<span class="line"><span>page_title_enable: true</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Date / Time format</span></span>
<span class="line"><span>## Hexo uses Moment.js to parse and display date</span></span>
<span class="line"><span>## You can customize the date format as defined in</span></span>
<span class="line"><span>## http://momentjs.com/docs/#/displaying/format/</span></span>
<span class="line"><span>date_format: Y-M-D</span></span>
<span class="line"><span>time_format: H:i</span></span>
<span class="line"><span></span></span>
<span class="line"><span># stylesheets loaded in the &lt;head&gt;</span></span>
<span class="line"><span>stylesheets:</span></span>
<span class="line"><span>  - /css/style.css</span></span>
<span class="line"><span></span></span>
<span class="line"><span># scripts loaded in the end of the body</span></span>
<span class="line"><span>scripts:</span></span>
<span class="line"><span>  - /js/script.js</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># plugin functions</span></span>
<span class="line"><span>## Mathjax: Math Formula Support</span></span>
<span class="line"><span>## https://www.mathjax.org</span></span>
<span class="line"><span>mathjax:</span></span>
<span class="line"><span>  enable: true</span></span>
<span class="line"><span>  import: demand # global or demand</span></span>
<span class="line"><span>  ## global: all pages will load mathjax,this will degrade performance and some grammers may be parsed wrong.</span></span>
<span class="line"><span>  ## demand: Recommend option,if your post need fomula, you can declare &#39;mathjax: true&#39; in Front-matter</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br><span class="line-number">63</span><br><span class="line-number">64</span><br><span class="line-number">65</span><br><span class="line-number">66</span><br><span class="line-number">67</span><br><span class="line-number">68</span><br><span class="line-number">69</span><br><span class="line-number">70</span><br><span class="line-number">71</span><br><span class="line-number">72</span><br><span class="line-number">73</span><br><span class="line-number">74</span><br><span class="line-number">75</span><br><span class="line-number">76</span><br><span class="line-number">77</span><br><span class="line-number">78</span><br><span class="line-number">79</span><br><span class="line-number">80</span><br><span class="line-number">81</span><br><span class="line-number">82</span><br><span class="line-number">83</span><br><span class="line-number">84</span><br><span class="line-number">85</span><br><span class="line-number">86</span><br><span class="line-number">87</span><br><span class="line-number">88</span><br><span class="line-number">89</span><br><span class="line-number">90</span><br><span class="line-number">91</span><br><span class="line-number">92</span><br><span class="line-number">93</span><br><span class="line-number">94</span><br><span class="line-number">95</span><br><span class="line-number">96</span><br><span class="line-number">97</span><br><span class="line-number">98</span><br><span class="line-number">99</span><br><span class="line-number">100</span><br><span class="line-number">101</span><br><span class="line-number">102</span><br><span class="line-number">103</span><br><span class="line-number">104</span><br><span class="line-number">105</span><br><span class="line-number">106</span><br><span class="line-number">107</span><br><span class="line-number">108</span><br></div></div><p>这时候运行一次</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>hexo clean &amp;&amp; hexo g &amp;&amp; hexo s</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br></div></div><p>即可看到效果</p><h3 id="第一次部署到服务器" tabindex="-1">第一次部署到服务器 <a class="header-anchor" href="#第一次部署到服务器" aria-label="Permalink to &quot;第一次部署到服务器&quot;">​</a></h3><p>直接使用github，将全部的文件都传到github上。前往服务器，执行<code>git clone</code>和<code>git pull</code>即可。</p><p>hexo搭建的博客系统有些问题，如果不带node_modules文件夹，在服务器上没办法重新执行<code>npm install</code>。所以就只能全部上传。</p><h3 id="php-github实现自动部署" tabindex="-1">php+github实现自动部署 <a class="header-anchor" href="#php-github实现自动部署" aria-label="Permalink to &quot;php+github实现自动部署&quot;">​</a></h3><p>实现方法请参考：</p><p><a href="https://github.com/xtzero/xtGithubWeebhookCi.php" target="_blank" rel="noreferrer">使用php配合github webhook进行自动部署</a></p><p>需要安装php运行环境，php版本要求 &gt; 5.6。</p><p>在网站根目录部署<code>ci.php</code>，让该文件能被ip访问到。</p><p>前往repo首页，依次选择<code>Settings-Webhooks-Add webhook</code>。在<code>Payload URL</code>中填入上述可执行的php的地址，比如<code>http://127.0.0.1/ci.php</code>。</p><p>添加成功后尝试对repo进行一次push操作，前往服务器查看是否已经自动拉取成功了。</p><p>php接收到push事件后会自动前往<code>web_root/repo_name</code>并执行<code>git pull</code>，相关代码在脚本的第28行。可以根据需要来修改。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("archive/buildblog/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
