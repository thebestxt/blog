import { L as Layout, _ as _sfc_main$7, u as useData, a as useRouter, i as inBrowser, c as createTitle, m as mergeHead, b as useRoute, p as pathToFile, R as RouterSymbol, d as initData, e as dataSymbol, C as Content, s as siteDataRef, f as createRouter } from "./VPTeamMembers.BFGsQtKg.js";
import { computed, mergeProps, useSSRContext, defineComponent, ref, onMounted, unref, withCtx, createTextVNode, toDisplayString, createVNode, watchEffect, watch, onUnmounted, h, createSSRApp } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrRenderComponent, ssrRenderClass, renderToString } from "vue/server-renderer";
import { a as awards } from "./data.Dk4_fmPJ.js";
import "./index.l0sNRNKZ.js";
import { ElButton, ElMessage, ElTag } from "element-plus";
import html2canvas from "html2canvas";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
import "@vueuse/core";
const theme = {
  Layout,
  enhanceApp: ({ app }) => {
    app.component("Badge", _sfc_main$7);
  }
};
const _sfc_main$6 = {
  __name: "DateFromFormatter",
  __ssrInlineRender: true,
  props: {
    format: {
      type: String,
      default: "Y-m-d"
    }
  },
  setup(__props) {
    const props = __props;
    const { frontmatter } = useData();
    const displayDate = computed(() => {
      if (!frontmatter.value.date) {
        return "";
      }
      const date = new Date(frontmatter.value.date);
      if (isNaN(date.getTime())) {
        return "";
      }
      return props.format.replaceAll("Y", date.getFullYear()).replaceAll("m", date.getMonth() - 0 + 1).replaceAll("d", date.getDate()).replaceAll("H", date.getHours()).replaceAll("i", date.getMinutes()).replaceAll("s", date.getSeconds());
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (!!displayDate.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-date" }, _attrs))}>${ssrInterpolate(displayDate.value)}</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../components/DateFromFormatter.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
function getEduString(data) {
  return `${data.school}（${data.level}）${data.major}专业，${data.begin[0]}年${data.begin[1]}月入学，${data.finish[0]}年${data.finish[1]}月毕业，${data.ending}学位。`;
}
var SkillType = /* @__PURE__ */ ((SkillType2) => {
  SkillType2["BACKEND"] = "后端";
  SkillType2["FRONTEND"] = "前端";
  SkillType2["DB"] = "数据库";
  SkillType2["SERVER"] = "服务器及运维";
  SkillType2["UNI"] = "跨平台开发";
  SkillType2["MP"] = "小程序";
  return SkillType2;
})(SkillType || {});
var SkillCategory = /* @__PURE__ */ ((SkillCategory2) => {
  SkillCategory2["LANG"] = "语言";
  SkillCategory2["FRAMEWORK"] = "框架";
  SkillCategory2["UI"] = "样式库";
  SkillCategory2["SDK"] = "类库";
  SkillCategory2["TOOL"] = "工具";
  SkillCategory2["CLI"] = "命令行工具";
  SkillCategory2["CICD"] = "版本控制/自动化部署";
  SkillCategory2["COMPOSE"] = "服务编排";
  return SkillCategory2;
})(SkillCategory || {});
function findItemFromStack(stack, niddle) {
  return stack.find((v) => v.value == niddle);
}
function filterItemsFromStack(stack, niddle) {
  return stack.filter((v) => niddle.includes(v.value));
}
const name = "温宇彤";
const photo = "/resume_photo.jpg";
const position = "前端工程师";
const profile = [
  {
    key: "qw",
    title: "毕业院校/学历",
    value: "大连工业大学·统招本科"
  },
  {
    key: "we",
    title: "个人网站",
    value: "https://thebestxt.cc",
    type: "url"
  },
  {
    key: "er",
    title: "出生年月",
    value: "1995-03"
  },
  {
    key: "rt",
    title: "Github",
    value: "https://github.com/xtzero",
    type: "url"
  },
  {
    key: "ty",
    title: "联系方式/微信",
    value: "18340800587"
  },
  {
    key: "yu",
    title: "邮箱",
    value: "xt@thebestxt.cc",
    type: "email"
  }
];
const describe = "以编程为爱好，并以终生编程为目标。永远对未知的事物充满好奇心，喜欢用专业能力为团队提供帮助与支持。";
const eduData = {
  school: "大连工业大学",
  level: "本科",
  major: "计算机科学与技术",
  begin: [2014, 8],
  finish: [2018, 6],
  ending: "工学学士"
};
const edu = getEduString(eduData);
const workPositions = [
  {
    key: "sd",
    label: "后端 PHP 开发工程师",
    value: "php",
    color: "#2B8ED3"
  },
  {
    key: "df",
    label: "前端 Vue.js 开发工程师",
    value: "vue",
    color: "#2B8ED3"
  },
  {
    key: "all",
    label: "全栈开发工程师",
    value: "all",
    color: "#2B8ED3"
  }
];
const works = [
  {
    key: "fg",
    companyName: "互联派教育科技（大连）有限公司",
    during: [[2019, 5], [2021, 12]],
    position: findItemFromStack(workPositions, "php"),
    content: "参与公司内部CRM中台系统、表单系统、一系列销售小程序等项目的后端部分的开发，参与一部分前端项目的维护。"
  },
  {
    key: "gh",
    companyName: "毕马威信息技术服务(大连)有限公司",
    during: [[2021, 12], [2023, 9]],
    position: findItemFromStack(workPositions, "vue"),
    content: "作为AMS运维组的前端技术成员，为内外部项目提供前端技术支持。包括但不限于前端技术选型、前端业务开发、前端代码优化等。"
  },
  {
    key: "se",
    companyName: "独立创业",
    during: [[2023, 9], "today"],
    position: findItemFromStack(workPositions, "all"),
    content: "独立创业阶段，通过朋友介绍以及一些互联网平台，接取完整的项目。完成需求评估、工时评估、开发、调试、交付。"
  }
];
const skills = [
  // 后端 语言
  {
    key: "hj",
    label: "PHP",
    value: "php",
    type: SkillType.BACKEND,
    category: SkillCategory.LANG
  },
  {
    key: "jk",
    label: "Node.js",
    value: "node",
    type: SkillType.BACKEND,
    category: SkillCategory.LANG
  },
  {
    key: "kl",
    label: "ThinkPHP 3.2.3",
    value: "tp",
    type: SkillType.BACKEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "qs",
    label: "Laravel",
    value: "l",
    type: SkillType.BACKEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "wd",
    label: "EasySwoole",
    value: "es",
    type: SkillType.BACKEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "ef",
    label: "CodeIginter",
    value: "ci",
    type: SkillType.BACKEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "rg",
    label: "Egg.js",
    value: "egg",
    type: SkillType.BACKEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "th",
    label: "Hyperf",
    value: "hf",
    type: SkillType.BACKEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "yj",
    label: "Workman Mysql",
    value: "wkm_mysql",
    type: SkillType.BACKEND,
    category: SkillCategory.SDK
  },
  {
    key: "uk",
    label: "Workman Crontab",
    value: "wkm_cron",
    type: SkillType.BACKEND,
    category: SkillCategory.SDK
  },
  {
    key: "il",
    label: "Laravel-mix",
    value: "lm",
    type: SkillType.BACKEND,
    category: SkillCategory.SDK
  },
  // 前端
  {
    key: "oa",
    label: "Vue.js",
    value: "vue",
    type: SkillType.FRONTEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "ps",
    label: "React.js",
    value: "react",
    type: SkillType.FRONTEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "pl",
    label: "Nuxt.js",
    value: "nuxt",
    type: SkillType.FRONTEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "ok",
    label: "Tailwind CSS",
    value: "tcss",
    type: SkillType.FRONTEND,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "ij",
    label: "Echarts",
    value: "ec",
    type: SkillType.FRONTEND,
    category: SkillCategory.SDK
  },
  {
    key: "uh",
    label: "jQuery",
    value: "jq",
    type: SkillType.FRONTEND,
    category: SkillCategory.SDK
  },
  {
    key: "yg",
    label: "百度统计 JS-SDK",
    value: "bd-js",
    type: SkillType.FRONTEND,
    category: SkillCategory.SDK
  },
  {
    key: "tf",
    label: "Element-UI",
    value: "ele",
    type: SkillType.FRONTEND,
    category: SkillCategory.UI
  },
  {
    key: "rd",
    label: "Flexable.js",
    value: "fljs",
    type: SkillType.FRONTEND,
    category: SkillCategory.UI
  },
  {
    key: "es",
    label: "@media 媒体查询",
    value: "@m",
    type: SkillType.FRONTEND,
    category: SkillCategory.TOOL
  },
  {
    key: "anim",
    label: "Anime.js",
    value: "animejs",
    type: SkillType.FRONTEND,
    category: SkillCategory.FRAMEWORK
  },
  // 跨平台
  {
    key: "wa",
    label: "Dart",
    value: "dart",
    type: SkillType.UNI,
    category: SkillCategory.LANG
  },
  {
    key: "aq",
    label: "Flutter",
    value: "flutter",
    type: SkillType.UNI,
    category: SkillCategory.FRAMEWORK
  },
  {
    key: "sw",
    label: "HTML 5+",
    value: "h5+",
    type: SkillType.UNI,
    category: SkillCategory.SDK
  },
  {
    key: "de",
    label: "uni-app",
    value: "uniapp",
    type: SkillType.UNI,
    category: SkillCategory.FRAMEWORK
  },
  // 数据库
  {
    key: "fr",
    label: "Mysql",
    value: "mysql",
    type: SkillType.DB
  },
  {
    key: "gt",
    label: "Redis",
    value: "redis",
    type: SkillType.DB
  },
  {
    key: "hy",
    label: "SQLite",
    value: "sqlite",
    type: SkillType.DB
  },
  // 小程序
  {
    key: "ju",
    label: "原生小程序技术：WXML、WXSS、JS",
    value: "ori-mp",
    type: SkillType.MP,
    category: SkillCategory.LANG
  },
  {
    key: "ki",
    label: "微信网页 JS-SDK",
    value: "wx-js",
    type: SkillType.MP,
    category: SkillCategory.SDK
  },
  {
    key: "lo",
    label: "Taro.js",
    value: "tarojs",
    type: SkillType.MP,
    category: SkillCategory.CLI
  },
  {
    key: "lp",
    label: "Taro-ui 组件库",
    value: "taroui",
    type: SkillType.MP,
    category: SkillCategory.UI
  },
  // Docker[-compose] 服务编排
  {
    key: "qe",
    label: "Gitlab",
    value: "gitlab",
    type: SkillType.SERVER,
    category: SkillCategory.CICD
  },
  {
    key: "qr",
    label: "Jenkins",
    value: "jenkins",
    type: SkillType.SERVER,
    category: SkillCategory.CICD
  },
  {
    key: "qt",
    label: "Docker",
    value: "docker",
    type: SkillType.SERVER,
    category: SkillCategory.COMPOSE
  },
  {
    key: "qy",
    label: "Docker Compose",
    value: "dockerc",
    type: SkillType.SERVER,
    category: SkillCategory.COMPOSE
  }
];
const projects = [
  {
    key: "qu",
    projectName: "大学印象 App",
    describe: "大学时期的创业项目，使用了 uniapp 的前身——5+Runtime 技术，搭建跨平台 App，在 App Store 和国内多家安卓市场上线。在校园内曾达到 10k+ 日活，为在校同学提供了查课表、成绩、社交、摄影分享、同行回家等多项服务。",
    role: "后端开发负责人",
    skills: filterItemsFromStack(skills, ["php", "tp", "mysql", "redis", "h5+", "vue", "ori-mp", "wx-js"])
  },
  {
    key: "qi",
    projectName: "互联派火箭中台管理系统",
    describe: "作为公司初代技术团队成员参与的第一个项目，是公司内部的中台管理系统，负责将公司业务数据流程化、数字化。将包括运营、市场、销售、教研、售后、商务、财务等多项内部业务流程整合到线上，并打通部门间数据，让整体的业务流程都在线上进行。",
    role: "主要后端开发、前端开发",
    skills: filterItemsFromStack(skills, ["php", "es", "hf", "wkm_mysql", "mysql", "redis", "vue", "ec"]),
    urlTitle: "火箭 - 互联派综合管理系统",
    url: "https://rocket.hulianpai.com"
  },
  {
    key: "qo",
    projectName: "互联派表单投放页",
    describe: "为运营和市场团队提供的线索收集工具，在中台系统中创建表单后，业务团队将表单投放到各个渠道，用户在页面中填写的信息会由中台进行数据过滤与清洗，最终整合为客户信息，交由后续的销售和教研团队进行下一步处理。",
    role: "后端开发，整合前端页面",
    skills: filterItemsFromStack(skills, ["php", "ci", "jq", "wx-js", "bd-js"]),
    urlTitle: "年薪30W+名企offer直通车",
    url: "https://fm.hlp.ink/user-form/996"
  },
  {
    key: "qp",
    projectName: "定时任务和任务队列",
    describe: "线索数据进入的时候会先进入任务队列，并由任务队列依次执行数据整合，以此保证数据可以有条不紊地依次处理。在中台系统中可以配置一些定时任务，定时任务同样由此任务按时执行。",
    role: "后端开发",
    skills: filterItemsFromStack(skills, ["php", "es", "wkm_cron", "wkm_mysql", "mysql", "redis"])
  },
  {
    key: "wr",
    projectName: "线索小程序",
    describe: "与前述的表单投放页别无二致，只是以小程序的形态呈现，最终目标都是收集线索。",
    role: "后端开发、小程序开发",
    skills: filterItemsFromStack(skills, ["php", "es", "wkm_mysql", "mysql", "redis", "ori-mp"])
  },
  {
    key: "wt",
    projectName: "毕马威智联平台 KCC",
    describe: "KCC是公司内部的核心项目，为审计团队提供线上共享文件、共享事项的服务，提供行业内的洞察信息。可对不同的用户、角色、实体等灵活配置权限，支持使用微软SSO和自定义账号密码登录。整个项目使用Vue组件进行编排，降低各模块间耦合性，为后续修改提供便捷。使用Flexable插件来处理响应式布局，让系统在各种分辨率的显示器中都能正常显示。",
    role: "前端开发工程师",
    skills: filterItemsFromStack(skills, ["vue", "ele", "fljs"]),
    urlTitle: "毕马威智联平台",
    url: "https://kcc.kpmg.com.cn/"
  },
  {
    key: "wy",
    projectName: "毕马威高管研修小程序 及 后台管理系统",
    describe: "为毕马威上海的 Marketing 团队提供的线上课程销售小程序以及后台管理系统，业务团队可以在后台上架课程并设定价格，用户可以在前台看到后台配置好的信息。除此之外还会提供一些行业内的资讯可以查看。",
    role: "小程序开发、测试、提交审核、发布",
    skills: filterItemsFromStack(skills, ["tarojs", "taroui"])
  },
  {
    key: "wu",
    projectName: "Digital Space 官网和展示系统",
    describe: "毕马威数字空间的展示页面，包含了天罡、伏羲等多个行业解决方案的展示。",
    role: "前端开发",
    skills: filterItemsFromStack(skills, ["nuxt", "vue"]),
    urlTitle: "毕马威数字空间站",
    url: "https://digitalspace.lighthousekpmg.com/digital-space-webui/"
  },
  {
    key: "wi",
    projectName: "博客引擎 Hikari",
    describe: "使用 PHP 和 Laravel 开发的博客系统，包含内容管理后台，支持文章和页面静态链接，支持自定义主题和二次开发。",
    role: "前端开发",
    skills: filterItemsFromStack(skills, ["php", "l", "lm", "vue"]),
    urlTitle: "Hikari 2 - 从前从前，有个人爱你很久",
    url: "https://hikari2.xtzero.me/"
  },
  {
    key: "wo",
    projectName: "SPCA Mooncake",
    describe: "为香港爱护动物协会制作的月饼售卖页。页面使用 Laravel 进行服务端渲染。前端上使用了 @media 媒体查询的方式写了近十套样式来做响应式布局，达到了数十款市面上的常见机型都可以完美显示的效果，还会根据不同方向的屏幕（例如手机、iPad、PC）提供不一样的排版方式。",
    role: "前端开发",
    skills: filterItemsFromStack(skills, ["vue", "@m", "tcss"]),
    urlTitle: "Mooncake 2023",
    url: "https://mooncake.spca.org.hk/"
  },
  {
    key: "qpsl",
    projectName: "悦途人 官网",
    describe: "为悦途人户外开发的官网项目。使用 Anime.js 实现动画效果，使用 Nuxt.js 作为前端框架，完成前端页面的渲染工作。",
    role: "独立开发",
    skills: filterItemsFromStack(skills, ["nuxt", "@m", "animejs"]),
    urlTitle: "悦途人 YTROUTDOOR",
    url: "http://ytroutdoor.com/"
  },
  {
    key: "elecdl",
    projectName: "国网辽宁大连供电公司法治工作室",
    describe: "为国家电网大连公司开发的法制工作项目。使用 egg.js 作为后端框架，并同时使用模板渲染前端页面。在主机上部署，并在让房间内其它 5 个大屏通过局域网访问主机上部署的服务，实现智慧屏展示的效果。",
    role: "独立开发",
    skills: filterItemsFromStack(skills, ["egg", "ele"])
  }
];
const skillList = [
  {
    key: "bb",
    type: SkillType.FRONTEND,
    skills: skills.filter((v) => [SkillType.FRONTEND, SkillType.MP, SkillType.UNI].includes(v.type))
  },
  {
    key: "cc",
    type: SkillType.BACKEND,
    skills: skills.filter((v) => v.type == SkillType.BACKEND)
  },
  {
    key: "dd",
    type: SkillType.DB,
    skills: skills.filter((v) => v.type == SkillType.DB)
  },
  {
    key: "ee",
    type: SkillType.SERVER,
    skills: skills.filter((v) => v.type == SkillType.SERVER)
  }
];
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const pagePosition = ref(position);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "me-container" }, _attrs))}><div class="download-url">下载：简历.pdf</div><div class="container_inner"><div class="namerow"><div class="name"><div class="nametext">${ssrInterpolate(name)}</div><div class="position">求职意向：${ssrInterpolate(pagePosition.value)}</div></div><img class="photo"${ssrRenderAttr("src", photo)}></div><div class="profile"><!--[-->`);
      ssrRenderList(profile, (v, k) => {
        _push(`<div class="profile-item"><div class="label">${ssrInterpolate(v.title)}</div>`);
        if (v.type === "url") {
          _push(`<a${ssrRenderAttr("href", v.value)} target="_blank" class="value url">${ssrInterpolate(v.value)}</a>`);
        } else if (v.type === "email") {
          _push(`<a${ssrRenderAttr("href", `mailto:${v.value}`)} target="_blank" class="value email">${ssrInterpolate(v.value)}</a>`);
        } else {
          _push(`<div class="value">${ssrInterpolate(v.value)}</div>`);
        }
        _push(`</div>`);
      });
      _push(`<!--]--></div><div class="title"> 个人简介 </div><div class="describe">${ssrInterpolate(describe)}</div><div class="title"> 教育经历 </div><div class="describe">${ssrInterpolate(edu)}</div><div class="title">工作经历</div><div class="works"><!--[-->`);
      ssrRenderList(works, (v, k) => {
        _push(`<div class="work-item"><div class="company">${ssrInterpolate(v.companyName)}(${ssrInterpolate(v.during[0][0])}.${ssrInterpolate(v.during[0][1])}~${ssrInterpolate(v.during[1] == "today" ? "至今" : `${v.during[1][0]}.${v.during[1][1]}`)}) </div><div class="position">工作岗位：${ssrInterpolate(v.position.label)}</div><div class="work-content">工作内容：${ssrInterpolate(v.content)}</div></div>`);
      });
      _push(`<!--]--></div><div class="title">项目经历</div><div class="projects"><!--[-->`);
      ssrRenderList(projects, (v, k) => {
        _push(`<div class="project-item"><div class="projectname">${ssrInterpolate(v.projectName)}</div>`);
        if (v.urlTitle && v.url) {
          _push(`<a class="projecturl" target="_blank"${ssrRenderAttr("href", v.url)}>${ssrInterpolate(v.urlTitle)}</a>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="projectdesc">${ssrInterpolate(v.describe)}</div><div class="myrole">${ssrInterpolate(v.role)}</div><div class="skills"><!--[-->`);
        ssrRenderList(v.skills, (vv, kk) => {
          _push(`<div class="skillitem">${ssrInterpolate(vv.label)}</div>`);
        });
        _push(`<!--]--></div></div>`);
      });
      _push(`<!--]--></div><div class="title">技能列表</div><div class="skills"><!--[-->`);
      ssrRenderList(skillList, (v, k) => {
        _push(`<div class="skillgroup"><div class="skill_group_title">${ssrInterpolate(v.type)}</div><div class="skill_group_items"><!--[-->`);
        ssrRenderList(v.skills, (vv, kk) => {
          _push(`<div class="skill_group_item">`);
          if (vv.category) {
            _push(`<div class="skill_item_catrgory">${ssrInterpolate(vv.category)}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="skill_item_name">${ssrInterpolate(vv.label)}</div></div>`);
        });
        _push(`<!--]--></div></div>`);
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("me/index.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = {
  __name: "BiliVideoIframe",
  __ssrInlineRender: true,
  props: {
    aid: {
      type: Number,
      default: 580522564
    },
    bvid: {
      type: String,
      default: "BV1364y1n7ux"
    },
    cid: {
      type: Number,
      default: 1389706544
    },
    p: Number
  },
  setup(__props) {
    const props = __props;
    const width = ref(880);
    const height = ref(495);
    const resize = () => {
      width.value = document.querySelector(".content-container").clientWidth;
      height.value = width / 880 * 495;
    };
    onMounted(() => {
      resize();
      window.addEventListener("resize", resize);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "bili-video-container",
        style: { width: `${width.value}px`, height: `${height.value}px` }
      }, _attrs))}><iframe class="bili-video-iframe"${ssrRenderAttr("src", `//player.bilibili.com/player.html?aid=${props.aid}&bvid=${props.bvid}&cid=${props.cid}&p=${props.p}`)} scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe></div>`);
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/BiliVideoIframe.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const brand0 = "/assets/award_0.CsEb-dMp.png";
const brand1 = "/assets/award_1.DAYpDYpx.png";
const brand2 = "/assets/award_2.CK_isIbO.png";
const brand3 = "/assets/award_3.DBK2Q3p5.png";
const _sfc_main$3 = {
  __name: "AwardBrand",
  __ssrInlineRender: true,
  props: {
    awardIndex: Number
  },
  setup(__props) {
    const brands = [
      brand0,
      brand1,
      brand2,
      brand3
    ];
    const props = __props;
    const award = computed(() => {
      return awards[props.awardIndex];
    });
    const width = ref(400);
    const height = ref(100);
    const resize = () => {
      const screenWidth = window.innerWidth;
      if (screenWidth < 960 && screenWidth > 450) {
        width.value = 400;
        height.value = 100;
      } else if (screenWidth < 450) {
        width.value = document.querySelector(".content-container").clientWidth;
        height.value = width.value / 4;
      } else {
        width.value = 400;
        height.value = 100;
      }
    };
    onMounted(() => {
      resize();
      window.addEventListener("resize", resize);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "award-brand-container",
        style: { width: `${width.value}px`, height: `${height.value}px` }
      }, _attrs))}><img class="award-brand-left"${ssrRenderAttr("src", brands[award.value.level.level])} alt=""><div class="award-brand-right"><div class="award-brand-name">${ssrInterpolate(award.value.name)}</div><div class="award-brand-describe">${ssrInterpolate(award.value.describe)}</div></div></div>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/awards/AwardBrand.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = {
  __name: "LongPicCapture",
  __ssrInlineRender: true,
  setup(__props) {
    const handleCapture = () => {
      const selector = "#VPContent > div > div > div.content";
      const captureDiv = document.querySelector(selector);
      console.log(captureDiv);
      if (!captureDiv) {
        ElMessage.error(`没有找到内容元素：${selector}`);
        return;
      }
      captureDiv.style.width = "430px";
      document.querySelector(".long-pic-cap-button").style.display = "none";
      captureDiv.style.fontSize = "x-large";
      const pDoms = [...document.querySelectorAll("#VPContent > div > div > div.content p")];
      pDoms.forEach((v) => v.style.lineHeight = "44px");
      captureDiv.style.padding = "100px 40px";
      if ([...document.querySelector("html").classList].includes("dark")) {
        document.querySelector("html").classList.remove("dark");
      }
      const footerDom = document.querySelector("#VPContent > div > div > div.content > div > footer");
      footerDom.innerHTML = '<div style="font-size: medium;">长图由thebextxt.cc x vitepress 生成</div>';
      html2canvas(captureDiv).then((canvas) => {
        const imageDataUrl = canvas.toDataURL("image/png");
        const link2 = document.createElement("a");
        link2.href = imageDataUrl;
        link2.download = "hikari_vitepress_long_pic_output.png";
        link2.style.display = "none";
        document.body.appendChild(link2);
        link2.click();
        document.body.removeChild(link2);
        ElMessage.success("生成完毕，将要刷新页面以重置布局");
        setTimeout(() => {
          location.reload();
        }, 1e3);
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(ElButton), mergeProps({
        class: "long-pic-cap-button",
        onClick: handleCapture
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`生成长图`);
          } else {
            return [
              createTextVNode("生成长图")
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../components/LongPicCapture.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _imports_0 = "/arrow-circle.svg";
const _sfc_main$1 = {
  __name: "MusicPlayer",
  __ssrInlineRender: true,
  setup(__props) {
    const router = useRouter();
    const show = ref(true);
    const progress = ref(0);
    const audioDom = ref(null);
    onMounted(() => {
      audioDom.value = document.getElementById("audioRef");
      audioDom.value.addEventListener("timeupdate", () => {
        progress.value = Math.ceil(audioDom.value.currentTime / audioDom.value.duration * 100);
      });
    });
    const handlePlay = () => {
      audioDom.value.play();
    };
    const handleStop = () => {
      audioDom.value.pause();
    };
    const handleAbout = () => {
      router.go("/pages/papperhouse.html");
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["music-player-container", show.value ? "player-show" : "player-hide"]
      }, _attrs))} data-v-27cd0e6b><img class="${ssrRenderClass(["arrow", show.value ? "arrowRotate" : ""])}"${ssrRenderAttr("src", _imports_0)} data-v-27cd0e6b><audio id="audioRef" class="audio" src="/media/papperhouse.m4a" data-v-27cd0e6b></audio><div class="mask" data-v-27cd0e6b>`);
      _push(ssrRenderComponent(unref(ElButton), {
        size: "small",
        style: { "margin-left": "20px" },
        round: "",
        type: "primary",
        onClick: handlePlay
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`播放`);
          } else {
            return [
              createTextVNode("播放")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(ElButton), {
        size: "small",
        round: "",
        type: "danger",
        onClick: handleStop
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`暂停`);
          } else {
            return [
              createTextVNode("暂停")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(ElButton), {
        size: "small",
        round: "",
        type: "",
        onClick: handleAbout
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`这首歌？`);
          } else {
            return [
              createTextVNode("这首歌？")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(ElTag), { style: { "margin-left": "20px" } }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(progress.value)}%`);
          } else {
            return [
              createTextVNode(toDisplayString(progress.value) + "%", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../components/MusicPlayer.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const MusicPlayer = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-27cd0e6b"]]);
const _sfc_main = {
  __name: "MyLayout",
  __ssrInlineRender: true,
  setup(__props) {
    const { Layout: Layout2 } = theme;
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Layout2), _attrs, {
        "nav-bar-content-after": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(MusicPlayer, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(MusicPlayer)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/MyLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const RawTheme = {
  extends: theme,
  enhanceApp({ app }) {
    app.component("DateFromFormatter", _sfc_main$6);
    app.component("LongPicCapture", _sfc_main$2);
    app.component("Me", _sfc_main$5);
    app.component("CupheadBiliVideoIframe", _sfc_main$4);
    app.component("CupheadAwardBrand", _sfc_main$3);
  },
  Layout: _sfc_main
};
const ClientOnly = defineComponent({
  setup(_, { slots }) {
    const show = ref(false);
    onMounted(() => {
      show.value = true;
    });
    return () => show.value && slots.default ? slots.default() : null;
  }
});
function useCodeGroups() {
  if (inBrowser) {
    window.addEventListener("click", (e) => {
      var _a;
      const el = e.target;
      if (el.matches(".vp-code-group input")) {
        const group = (_a = el.parentElement) == null ? void 0 : _a.parentElement;
        if (!group)
          return;
        const i = Array.from(group.querySelectorAll("input")).indexOf(el);
        if (i < 0)
          return;
        const blocks = group.querySelector(".blocks");
        if (!blocks)
          return;
        const current = Array.from(blocks.children).find((child) => child.classList.contains("active"));
        if (!current)
          return;
        const next = blocks.children[i];
        if (!next || current === next)
          return;
        current.classList.remove("active");
        next.classList.add("active");
        const label = group == null ? void 0 : group.querySelector(`label[for="${el.id}"]`);
        label == null ? void 0 : label.scrollIntoView({ block: "nearest" });
      }
    });
  }
}
function useCopyCode() {
  if (inBrowser) {
    const timeoutIdMap = /* @__PURE__ */ new WeakMap();
    window.addEventListener("click", (e) => {
      var _a;
      const el = e.target;
      if (el.matches('div[class*="language-"] > button.copy')) {
        const parent = el.parentElement;
        const sibling = (_a = el.nextElementSibling) == null ? void 0 : _a.nextElementSibling;
        if (!parent || !sibling) {
          return;
        }
        const isShell = /language-(shellscript|shell|bash|sh|zsh)/.test(parent.className);
        const ignoredNodes = [".vp-copy-ignore", ".diff.remove"];
        const clone = sibling.cloneNode(true);
        clone.querySelectorAll(ignoredNodes.join(",")).forEach((node) => node.remove());
        let text = clone.textContent || "";
        if (isShell) {
          text = text.replace(/^ *(\$|>) /gm, "").trim();
        }
        copyToClipboard(text).then(() => {
          el.classList.add("copied");
          clearTimeout(timeoutIdMap.get(el));
          const timeoutId = setTimeout(() => {
            el.classList.remove("copied");
            el.blur();
            timeoutIdMap.delete(el);
          }, 2e3);
          timeoutIdMap.set(el, timeoutId);
        });
      }
    });
  }
}
async function copyToClipboard(text) {
  try {
    return navigator.clipboard.writeText(text);
  } catch {
    const element = document.createElement("textarea");
    const previouslyFocusedElement = document.activeElement;
    element.value = text;
    element.setAttribute("readonly", "");
    element.style.contain = "strict";
    element.style.position = "absolute";
    element.style.left = "-9999px";
    element.style.fontSize = "12pt";
    const selection = document.getSelection();
    const originalRange = selection ? selection.rangeCount > 0 && selection.getRangeAt(0) : null;
    document.body.appendChild(element);
    element.select();
    element.selectionStart = 0;
    element.selectionEnd = text.length;
    document.execCommand("copy");
    document.body.removeChild(element);
    if (originalRange) {
      selection.removeAllRanges();
      selection.addRange(originalRange);
    }
    if (previouslyFocusedElement) {
      previouslyFocusedElement.focus();
    }
  }
}
function useUpdateHead(route, siteDataByRouteRef) {
  let isFirstUpdate = true;
  let managedHeadElements = [];
  const updateHeadTags = (newTags) => {
    if (isFirstUpdate) {
      isFirstUpdate = false;
      newTags.forEach((tag) => {
        const headEl = createHeadElement(tag);
        for (const el of document.head.children) {
          if (el.isEqualNode(headEl)) {
            managedHeadElements.push(el);
            return;
          }
        }
      });
      return;
    }
    const newElements = newTags.map(createHeadElement);
    managedHeadElements.forEach((oldEl, oldIndex) => {
      const matchedIndex = newElements.findIndex((newEl) => newEl == null ? void 0 : newEl.isEqualNode(oldEl ?? null));
      if (matchedIndex !== -1) {
        delete newElements[matchedIndex];
      } else {
        oldEl == null ? void 0 : oldEl.remove();
        delete managedHeadElements[oldIndex];
      }
    });
    newElements.forEach((el) => el && document.head.appendChild(el));
    managedHeadElements = [...managedHeadElements, ...newElements].filter(Boolean);
  };
  watchEffect(() => {
    const pageData = route.data;
    const siteData = siteDataByRouteRef.value;
    const pageDescription = pageData && pageData.description;
    const frontmatterHead = pageData && pageData.frontmatter.head || [];
    const title = createTitle(siteData, pageData);
    if (title !== document.title) {
      document.title = title;
    }
    const description = pageDescription || siteData.description;
    let metaDescriptionElement = document.querySelector(`meta[name=description]`);
    if (metaDescriptionElement) {
      if (metaDescriptionElement.getAttribute("content") !== description) {
        metaDescriptionElement.setAttribute("content", description);
      }
    } else {
      createHeadElement(["meta", { name: "description", content: description }]);
    }
    updateHeadTags(mergeHead(siteData.head, filterOutHeadDescription(frontmatterHead)));
  });
}
function createHeadElement([tag, attrs, innerHTML]) {
  const el = document.createElement(tag);
  for (const key in attrs) {
    el.setAttribute(key, attrs[key]);
  }
  if (innerHTML) {
    el.innerHTML = innerHTML;
  }
  if (tag === "script" && !attrs.async) {
    el.async = false;
  }
  return el;
}
function isMetaDescription(headConfig) {
  return headConfig[0] === "meta" && headConfig[1] && headConfig[1].name === "description";
}
function filterOutHeadDescription(head) {
  return head.filter((h2) => !isMetaDescription(h2));
}
const hasFetched = /* @__PURE__ */ new Set();
const createLink = () => document.createElement("link");
const viaDOM = (url) => {
  const link2 = createLink();
  link2.rel = `prefetch`;
  link2.href = url;
  document.head.appendChild(link2);
};
const viaXHR = (url) => {
  const req = new XMLHttpRequest();
  req.open("GET", url, req.withCredentials = true);
  req.send();
};
let link;
const doFetch = inBrowser && (link = createLink()) && link.relList && link.relList.supports && link.relList.supports("prefetch") ? viaDOM : viaXHR;
function usePrefetch() {
  if (!inBrowser) {
    return;
  }
  if (!window.IntersectionObserver) {
    return;
  }
  let conn;
  if ((conn = navigator.connection) && (conn.saveData || /2g/.test(conn.effectiveType))) {
    return;
  }
  const rIC = window.requestIdleCallback || setTimeout;
  let observer = null;
  const observeLinks = () => {
    if (observer) {
      observer.disconnect();
    }
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const link2 = entry.target;
          observer.unobserve(link2);
          const { pathname } = link2;
          if (!hasFetched.has(pathname)) {
            hasFetched.add(pathname);
            const pageChunkPath = pathToFile(pathname);
            if (pageChunkPath)
              doFetch(pageChunkPath);
          }
        }
      });
    });
    rIC(() => {
      document.querySelectorAll("#app a").forEach((link2) => {
        const { hostname, pathname } = new URL(link2.href instanceof SVGAnimatedString ? link2.href.animVal : link2.href, link2.baseURI);
        const extMatch = pathname.match(/\.\w+$/);
        if (extMatch && extMatch[0] !== ".html") {
          return;
        }
        if (
          // only prefetch same tab navigation, since a new tab will load
          // the lean js chunk instead.
          link2.target !== "_blank" && // only prefetch inbound links
          hostname === location.hostname
        ) {
          if (pathname !== location.pathname) {
            observer.observe(link2);
          } else {
            hasFetched.add(pathname);
          }
        }
      });
    });
  };
  onMounted(observeLinks);
  const route = useRoute();
  watch(() => route.path, observeLinks);
  onUnmounted(() => {
    observer && observer.disconnect();
  });
}
function resolveThemeExtends(theme2) {
  if (theme2.extends) {
    const base = resolveThemeExtends(theme2.extends);
    return {
      ...base,
      ...theme2,
      async enhanceApp(ctx) {
        if (base.enhanceApp)
          await base.enhanceApp(ctx);
        if (theme2.enhanceApp)
          await theme2.enhanceApp(ctx);
      }
    };
  }
  return theme2;
}
const Theme = resolveThemeExtends(RawTheme);
const VitePressApp = defineComponent({
  name: "VitePressApp",
  setup() {
    const { site, lang, dir } = useData();
    onMounted(() => {
      watchEffect(() => {
        document.documentElement.lang = lang.value;
        document.documentElement.dir = dir.value;
      });
    });
    if (site.value.router.prefetchLinks) {
      usePrefetch();
    }
    useCopyCode();
    useCodeGroups();
    if (Theme.setup)
      Theme.setup();
    return () => h(Theme.Layout);
  }
});
async function createApp() {
  globalThis.__VITEPRESS__ = true;
  const router = newRouter();
  const app = newApp();
  app.provide(RouterSymbol, router);
  const data = initData(router.route);
  app.provide(dataSymbol, data);
  app.component("Content", Content);
  app.component("ClientOnly", ClientOnly);
  Object.defineProperties(app.config.globalProperties, {
    $frontmatter: {
      get() {
        return data.frontmatter.value;
      }
    },
    $params: {
      get() {
        return data.page.value.params;
      }
    }
  });
  if (Theme.enhanceApp) {
    await Theme.enhanceApp({
      app,
      router,
      siteData: siteDataRef
    });
  }
  return { app, router, data };
}
function newApp() {
  return createSSRApp(VitePressApp);
}
function newRouter() {
  let isInitialPageLoad = inBrowser;
  let initialPath;
  return createRouter((path) => {
    let pageFilePath = pathToFile(path);
    let pageModule = null;
    if (pageFilePath) {
      if (isInitialPageLoad) {
        initialPath = pageFilePath;
      }
      if (isInitialPageLoad || initialPath === pageFilePath) {
        pageFilePath = pageFilePath.replace(/\.js$/, ".lean.js");
      }
      if (true) {
        pageModule = import(
          /*@vite-ignore*/
          pageFilePath + "?t=" + Date.now()
        );
      }
    }
    if (inBrowser) {
      isInitialPageLoad = false;
    }
    return pageModule;
  }, Theme.NotFound);
}
if (inBrowser) {
  createApp().then(({ app, router, data }) => {
    router.go().then(() => {
      useUpdateHead(router.route, data.site);
      app.mount("#app");
    });
  });
}
async function render(path) {
  const { app, router } = await createApp();
  await router.go(path);
  const ctx = { content: "" };
  ctx.content = await renderToString(app, ctx);
  return ctx;
}
export {
  render
};
