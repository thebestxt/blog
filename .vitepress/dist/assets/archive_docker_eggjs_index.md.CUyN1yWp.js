import{_ as n,E as i,c as p,J as l,m as s,a as e,a4 as h,o as t}from"./chunks/framework.-bLyTaK9.js";const v=JSON.parse('{"title":"使用 docker-compose 部署一个 egg.js 应用","description":"","frontmatter":{"date":"2023-08-28T00:00:00.000Z"},"headers":[],"relativePath":"archive/docker_eggjs/index.md","filePath":"archive/docker_eggjs/index.md","lastUpdated":1714979866000}'),k={name:"archive/docker_eggjs/index.md"},d=s("h1",{id:"使用-docker-compose-部署一个-egg-js-应用",tabindex:"-1"},[e("使用 docker-compose 部署一个 egg.js 应用 "),s("a",{class:"header-anchor",href:"#使用-docker-compose-部署一个-egg-js-应用","aria-label":'Permalink to "使用 docker-compose 部署一个 egg.js 应用"'},"​")],-1),c=h(`<p>计划是使用docker-compose编排三个服务：</p><ol><li>nginx</li><li>node</li><li>mysql</li></ol><p>nginx 的配置、node 应用的环境变量、mysql 的配置和数据文件均外挂出来。</p><p>下面是 docker-compose.yml</p><div class="language-yml vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">yml</span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">version</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;3&#39;</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">services</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">  nginx</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">nginx:latest</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    env_file</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">./docker/docker.env</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    ports</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;80:80&quot;</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    volumes</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">./docker/nginx/nginx.conf:/etc/nginx/conf.d/default.conf</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    depends_on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">node</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">  node</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">node:14</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    env_file</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">./docker/docker.env</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    working_dir</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">/www</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    volumes</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">.:/www</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    command</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;./docker/init.sh&quot;</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    depends_on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">mysql</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    ports</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;7001:7001&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">  mysql</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">mysql:latest</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    env_file</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">./docker/docker.env</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    working_dir</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">/www</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    ports</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;30001:3306&quot;</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">    volumes</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">./docker/mysql/init.sh:/www/init.sh</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">./docker/mysql/init.sql:/www/init.sql</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">./docker/mysql/my.cnf:/etc/my.cnf</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      - </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">./docker/mysql/data:/var/lib/mysql</span></span></code></pre></div><p>为了让目录结构更像一个应用层项目而不是一个docker配置，我要把项目代码放在根目录，docker 作为一个子目录放在项目目录下。应用目录结构如下。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>.</span></span>
<span class="line"><span>├── app</span></span>
<span class="line"><span>├── config</span></span>
<span class="line"><span>├── docker （docker 相关的放在这）</span></span>
<span class="line"><span>│   ├── mysql</span></span>
<span class="line"><span>│   │   └── data</span></span>
<span class="line"><span>│   └── nginx</span></span>
<span class="line"><span>├── logs</span></span>
<span class="line"><span>├── public</span></span>
<span class="line"><span>├── run</span></span>
<span class="line"><span>└── test</span></span></code></pre></div><p>docker 相关又分为mysql、nginx、应用配置和启动脚本。docker 目录下文件和目录结构如下。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>.</span></span>
<span class="line"><span>├── docker.env</span></span>
<span class="line"><span>├── docker.env.example</span></span>
<span class="line"><span>├── init.sh</span></span>
<span class="line"><span>├── mysql</span></span>
<span class="line"><span>│   ├── data</span></span>
<span class="line"><span>│   │   └── (mysql 数据文件)</span></span>
<span class="line"><span>│   ├── init.sql</span></span>
<span class="line"><span>│   └── my.cnf</span></span>
<span class="line"><span>└── nginx   </span></span>
<span class="line"><span>    └── nginx.conf</span></span></code></pre></div><p>docker.env 中配置环境变量，并在 docker-compose.yml 中引用。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span>APP_ENV: local</span></span>
<span class="line"><span>APP_DOMAIN=bean-local.xtzero.me</span></span>
<span class="line"><span></span></span>
<span class="line"><span>APP_RUN_CMD=dev</span></span>
<span class="line"><span>MYSQL_ROOT_PASSWORD: 12345678</span></span>
<span class="line"><span>MYSQL_DATABASE: bean</span></span>
<span class="line"><span>MYSQL_USER: mysql</span></span>
<span class="line"><span>MYSQL_PASSWORD: 12345678</span></span></code></pre></div><p>init.sh 中配置应用的启动脚本，并在 node 容器中执行。</p><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">echo</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> copy</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> config/env</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">touch</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> /www/config/env</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">echo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> \${APP_ENV} </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">&gt;</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> /www/config/env</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> run</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> \${APP_RUN_CMD}</span></span></code></pre></div><p>mysql/init.sql 中存的是 mysql 的启动脚本，可以在第一次启动服务的时候初始化数据库表结构。</p><p>nginx/nginx.conf 中存放 nginx 的配置，外挂出来是方便修改。</p><p>mysql/data 是 mysql 的数据目录，外挂出来是为了持久化存储。</p><p>一切都配置好了之后尝试在本地启动，然后写业务代码。在本地调试好了之后上服务器部署。最坑的事来了。服务器内存满了。突然就体现了个人开发者的窘迫。没办法升级内存，就只能阉割掉 docker-compose 里的 mysql 了。这样就不如让这个项目和其他项目一起用公共的 mysql 了。于是这个项目就变成了，在本地开发用 docker，在生产环境用普通 egg.js 的方式启动。</p><p><a href="http://bean.xtzero.me/" target="_blank" rel="noreferrer">成品地址</a></p>`,18);function E(r,o,g,y,F,m){const a=i("DateFromFormatter");return t(),p("div",null,[d,l(a),c])}const C=n(k,[["render",E]]);export{v as __pageData,C as default};
