import {
    type EduData,
    type Profile,
    type WorkItem,
    type WorkPositions,
    getEduString,
    findItemFromStack,
    type Skills,
    type Projects,
    filterItemsFromStack,
    SkillType,
    SkillCategory,
    type SkillListGroup,
    type SkillItem,
    type LeaveReasons,
    type LeaveReasonItem
} from './types.ts'

export const delimiters: string[] = ['zx', 'xc', 'cv', 'vb', 'bn', 'nm']
export const name: string = '温宇彤'
export const photo = '/resume_photo.jpg'
export const position: string = '前端开发工程师'
export const downloadUrl: string = 'resume_xt_ow_latest.pdf'
export const downloadFileName: string = '温宇彤_前端_6年_大连工业大学_2014-2018本科_20241008.pdf'
export const profile: Profile = [
    {
        key: 'qw',
        title: '毕业院校/学历',
        value: '大连工业大学·统招本科'
    },
    {
        key: 'we',
        title: '个人网站',
        value: 'https://thebestxt.cc',
        type: 'url'
    },
    {
        key: 'er',
        title: '出生年月',
        value: '1995-03'
    },
    {
        key: 'rt',
        title: 'Github',
        value: 'https://github.com/xtzero',
        type: 'url'
    },
    {
        key: 'ty',
        title: '联系方式/微信',
        value: '18340800587'
    },
    {
        key: 'yu',
        title: '邮箱',
        value: 'xt@thebestxt.cc',
        type: 'email'
    }
]

export const describeKey: string = 'aa'
export const describe: string = '以编程为爱好，并以终生编程为目标。永远对未知的事物充满好奇心，喜欢用专业能力为团队提供帮助与支持。'

const eduData: EduData = {
    school: '大连工业大学',
    level: '本科',
    major: '计算机科学与技术',
    begin: [2014, 8],
    finish: [2018, 6],
    ending: '工学学士'
}
export const eduKey: string = 'as'
export const edu: string = getEduString(eduData)

const workPositions: WorkPositions = [
    {
        key: 'sd',
        label: '后端 PHP 开发工程师',
        value: 'php',
        color: '#2B8ED3'
    },
    {
        key: 'df',
        label: '前端 Vue.js 开发工程师',
        value: 'vue',
        color: '#2B8ED3'
    },
    {
        key: 'all',
        label: '全栈开发工程师',
        value: 'all',
        color: '#2B8ED3'
    },
    {
        key: 'fr',
        label: '前端开发工程师',
        value: 'front',
        color: '#2B8ED3'
    },
]

export const leaveReasons: LeaveReasons = [
    {
        value: 'self',
        label: '主动离职'
    },
    {
        value: 'comp_q',
        label: '公司解散'
    },
    {
        value: 'fireme_toge',
        label: '公司裁员，协商一致离职'
    }
]

export const works: WorkItem[] = [
    {
        key: 'fg',
        companyName: '互联派教育科技（大连）有限公司',
        during: [[2019, 5], [2021, 12]],
        position: findItemFromStack(workPositions, 'php'),
        content: '参与公司内部CRM中台系统、表单系统、一系列销售小程序等项目的后端部分的开发，参与一部分前端项目的维护。',
        leaveReason: findItemFromStack(leaveReasons, 'self')
    },
    {
        key: 'gh',
        companyName: '毕马威信息技术服务(大连)有限公司',
        during: [[2021, 12], [2023, 9]],
        position: findItemFromStack(workPositions, 'vue'),
        content: '作为AMS运维组的前端技术成员，为内外部项目提供前端技术支持。包括但不限于前端技术选型、前端业务开发、前端代码优化等。',
        leaveReason: findItemFromStack(leaveReasons, 'fireme_toge')
    },
    {
        key: 'se',
        companyName: '独立创业',
        during: [[2023, 9], [2024, 7]],
        position: findItemFromStack(workPositions, 'all'),
        content: '独立创业阶段，通过朋友介绍以及一些互联网平台，接取完整的项目。完成需求评估、工时评估、开发、调试、交付。'
    },
    {
        key: 'op',
        companyName: '大连得游信息技术有限公司',
        during: [[2024, 7], [2024, 10]],
        position: findItemFromStack(workPositions, 'front'),
        content: '负责公司内部的营销活动开发，内部后台管理系统开发。',
        leaveReason: findItemFromStack(leaveReasons, 'comp_q')
    }
]

const skills: Skills = [
    // 后端 语言
    {
        key: 'hj',
        label: 'PHP',
        value: 'php',
        type: SkillType.BACKEND,
        category: SkillCategory.LANG
    },
    {
        key: 'jk',
        label: 'Node.js',
        value: 'node',
        type: SkillType.BACKEND,
        category: SkillCategory.LANG
    },
    {
        key: 'kl',
        label: 'ThinkPHP',
        value: 'tp',
        type: SkillType.BACKEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'qs',
        label: 'Laravel',
        value: 'l',
        type: SkillType.BACKEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'wd',
        label: 'EasySwoole',
        value: 'es',
        type: SkillType.BACKEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'ef',
        label: 'CodeIginter',
        value: 'ci',
        type: SkillType.BACKEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'rg',
        label: 'Egg.js',
        value: 'egg',
        type: SkillType.BACKEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'th',
        label: 'Hyperf',
        value: 'hf',
        type: SkillType.BACKEND,
        category: SkillCategory.FRAMEWORK
    },
    // {
    //     key: 'yj',
    //     label: 'Workman Mysql',
    //     value: 'wkm_mysql',
    //     type: SkillType.BACKEND,
    //     category: SkillCategory.SDK
    // },
    // {
    //     key: 'uk',
    //     label: 'Workman Crontab',
    //     value: 'wkm_cron',
    //     type: SkillType.BACKEND,
    //     category: SkillCategory.SDK
    // },
    {
        key: 'il',
        label: 'Laravel-mix',
        value: 'lm',
        type: SkillType.BACKEND,
        category: SkillCategory.SDK
    },
    // 前端
    {
        key: 'oa',
        label: 'Vue.js',
        value: 'vue',
        type: SkillType.FRONTEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'ps',
        label: 'React.js',
        value: 'react',
        type: SkillType.FRONTEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'pl',
        label: 'Nuxt.js',
        value: 'nuxt',
        type: SkillType.FRONTEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'ok',
        label: 'Tailwind CSS',
        value: 'tcss',
        type: SkillType.FRONTEND,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'ij',
        label: 'Echarts',
        value: 'ec',
        type: SkillType.FRONTEND,
        category: SkillCategory.SDK
    },
    // {
    //     key: 'uh',
    //     label: 'jQuery',
    //     value: 'jq',
    //     type: SkillType.FRONTEND,
    //     category: SkillCategory.SDK
    // },
    // {
    //     key: 'yg',
    //     label: '百度统计 JS-SDK',
    //     value: 'bd-js',
    //     type: SkillType.FRONTEND,
    //     category: SkillCategory.SDK
    // },
    {
        key: 'tf',
        label: 'Element-UI',
        value: 'ele',
        type: SkillType.FRONTEND,
        category: SkillCategory.UI
    },
    // {
    //     key: 'rd',
    //     label: 'Flexable.js',
    //     value: 'fljs',
    //     type: SkillType.FRONTEND,
    //     category: SkillCategory.UI
    // },
    // {
    //     key: 'es',
    //     label: '@media 媒体查询',
    //     value: '@m',
    //     type: SkillType.FRONTEND,
    //     category: SkillCategory.TOOL
    // },
    // {
    //     key: 'anim',
    //     label: 'Anime.js',
    //     value: 'animejs',
    //     type: SkillType.FRONTEND,
    //     category: SkillCategory.FRAMEWORK
    // },
    // 跨平台
    {
        key: 'wa',
        label: 'Dart',
        value: 'dart',
        type: SkillType.UNI,
        category: SkillCategory.LANG
    },
    {
        key: 'aq',
        label: 'Flutter',
        value: 'flutter',
        type: SkillType.UNI,
        category: SkillCategory.FRAMEWORK
    },
    {
        key: 'sw',
        label: 'HTML 5+',
        value: 'h5+',
        type: SkillType.UNI,
        category: SkillCategory.SDK
    },
    {
        key: 'de',
        label: 'uni-app',
        value: 'uniapp',
        type: SkillType.UNI,
        category: SkillCategory.FRAMEWORK
    },
    // 数据库
    {
        key: 'fr',
        label: 'Mysql',
        value: 'mysql',
        type: SkillType.DB
    },
    {
        key: 'gt',
        label: 'Redis',
        value: 'redis',
        type: SkillType.DB
    },
    {
        key: 'hy',
        label: 'SQLite',
        value: 'sqlite',
        type: SkillType.DB
    },
    // 小程序
    {
        key: 'ju',
        label: '原生小程序技术：WXML、WXSS、JS',
        value: 'ori-mp',
        type: SkillType.MP,
        category: SkillCategory.LANG
    },
    {
        key: 'ki',
        label: '微信网页 JS-SDK',
        value: 'wx-js',
        type: SkillType.MP,
        category: SkillCategory.SDK
    },
    {
        key: 'lo',
        label: 'Taro.js',
        value: 'tarojs',
        type: SkillType.MP,
        category: SkillCategory.CLI
    },
    {
        key: 'lp',
        label: 'Taro-ui 组件库',
        value: 'taroui',
        type: SkillType.MP,
        category: SkillCategory.UI
    },
// Docker[-compose] 服务编排
    {
        key: 'qe',
        label: 'Gitlab',
        value: 'gitlab',
        type: SkillType.SERVER,
        category: SkillCategory.CICD,
    },
    {
        key: 'qr',
        label: 'Jenkins',
        value: 'jenkins',
        type: SkillType.SERVER,
        category: SkillCategory.CICD,
    },
    {
        key: 'qt',
        label: 'Docker',
        value: 'docker',
        type: SkillType.SERVER,
        category: SkillCategory.COMPOSE,
    },
    {
        key: 'qy',
        label: 'Docker Compose',
        value: 'dockerc',
        type: SkillType.SERVER,
        category: SkillCategory.COMPOSE,
    }
]

export const projects: Projects = [
    {
        key: 'qu',
        projectName: '大学印象 App',
        describe: '大学时期的创业项目，使用了 uniapp 的前身——5+Runtime 技术，搭建跨平台 App，在 App Store 和国内多家安卓市场上线。在校园内曾达到 10k+ 日活，为在校同学提供了查课表、成绩、社交、摄影分享、同行回家等多项服务。',
        role: '后端开发负责人',
        skills: filterItemsFromStack(skills, ['php', 'tp', 'mysql', 'redis', 'h5+', 'vue', 'ori-mp', 'wx-js'])
    },
    {
        key: 'qi',
        projectName: '互联派火箭中台管理系统',
        describe: '作为公司初代技术团队成员参与的第一个项目，是公司内部的中台管理系统，负责将公司业务数据流程化、数字化。将包括运营、市场、销售、教研、售后、商务、财务等多项内部业务流程整合到线上，并打通部门间数据，让整体的业务流程都在线上进行。',
        role: '主要后端开发、前端开发',
        skills: filterItemsFromStack(skills, ['php', 'es', 'hf', 'wkm_mysql', 'mysql', 'redis', 'vue', 'ec']),
        urlTitle: '火箭 - 互联派综合管理系统',
        url: 'https://rocket.hulianpai.com'
    },
    {
        key: 'qo',
        projectName: '互联派表单投放页',
        describe: '为运营和市场团队提供的线索收集工具，在中台系统中创建表单后，业务团队将表单投放到各个渠道，用户在页面中填写的信息会由中台进行数据过滤与清洗，最终整合为客户信息，交由后续的销售和教研团队进行下一步处理。',
        role: '后端开发，整合前端页面',
        skills: filterItemsFromStack(skills, ['php', 'ci', 'jq', 'wx-js', 'bd-js']),
        urlTitle: '年薪30W+名企offer直通车',
        url: 'https://fm.hlp.ink/user-form/996'
    },
    // {
    //     key: 'qp',
    //     projectName: '定时任务和任务队列',
    //     describe: '线索数据进入的时候会先进入任务队列，并由任务队列依次执行数据整合，以此保证数据可以有条不紊地依次处理。在中台系统中可以配置一些定时任务，定时任务同样由此任务按时执行。',
    //     role: '后端开发',
    //     skills: filterItemsFromStack(skills, ['php', 'es', 'wkm_cron', 'wkm_mysql', 'mysql', 'redis']),
    // },
    // {
    //     key: 'wr',
    //     projectName: '线索小程序',
    //     describe: '与前述的表单投放页别无二致，只是以小程序的形态呈现，最终目标都是收集线索。',
    //     role: '后端开发、小程序开发',
    //     skills: filterItemsFromStack(skills, ['php', 'es', 'wkm_mysql', 'mysql', 'redis', 'ori-mp']),
    // },
    {
        key: 'wt',
        projectName: '毕马威智联平台 KCC',
        describe: 'KCC是公司内部的核心项目，为审计团队提供线上共享文件、共享事项的服务，提供行业内的洞察信息。可对不同的用户、角色、实体等灵活配置权限，支持使用微软SSO和自定义账号密码登录。整个项目使用Vue组件进行编排，降低各模块间耦合性，为后续修改提供便捷。使用Flexable插件来处理响应式布局，让系统在各种分辨率的显示器中都能正常显示。',
        role: '前端开发工程师',
        skills: filterItemsFromStack(skills, ['vue', 'ele', 'fljs']),
        urlTitle: '毕马威智联平台',
        url: 'https://kcc.kpmg.com.cn/'
    },
    {
        key: 'wy',
        projectName: '毕马威高管研修小程序 及 后台管理系统',
        describe: '为毕马威上海的 Marketing 团队提供的线上课程销售小程序以及后台管理系统，业务团队可以在后台上架课程并设定价格，用户可以在前台看到后台配置好的信息。除此之外还会提供一些行业内的资讯可以查看。',
        role: '小程序开发、测试、提交审核、发布',
        skills: filterItemsFromStack(skills, ['tarojs', 'taroui']),
    },
    {
        key: 'wu',
        projectName: 'Digital Space 官网和展示系统',
        describe: '毕马威数字空间的展示页面，包含了天罡、伏羲等多个行业解决方案的展示。',
        role: '前端开发',
        skills: filterItemsFromStack(skills, ['nuxt', 'vue']),
        urlTitle: '毕马威数字空间站',
        url: 'https://digitalspace.lighthousekpmg.com/digital-space-webui/'
    },
    {
        key: 'wi',
        projectName: '博客引擎 Hikari',
        describe: '使用 PHP 和 Laravel 开发的博客系统，包含内容管理后台，支持文章和页面静态链接，支持自定义主题和二次开发。',
        role: '前端开发',
        skills: filterItemsFromStack(skills, ['php', 'l', 'lm', 'vue']),
        urlTitle: 'Hikari 2 - 从前从前，有个人爱你很久',
        url: 'https://hikari2.xtzero.me/'
    },
    {
        key: 'wo',
        projectName: 'SPCA Mooncake',
        describe: '为香港爱护动物协会制作的月饼售卖页。页面使用 Laravel 进行服务端渲染。前端上使用了 @media 媒体查询的方式写了近十套样式来做响应式布局，达到了数十款市面上的常见机型都可以完美显示的效果，还会根据不同方向的屏幕（例如手机、iPad、PC）提供不一样的排版方式。',
        role: '前端开发',
        skills: filterItemsFromStack(skills, ['vue', '@m', 'tcss']),
        urlTitle: 'Mooncake 2023',
        url: 'https://mooncake.spca.org.hk/'
    },
    // {
    //     key: 'qpsl',
    //     projectName: '悦途人 官网',
    //     describe: '为悦途人户外开发的官网项目。使用 Anime.js 实现动画效果，使用 Nuxt.js 作为前端框架，完成前端页面的渲染工作。',
    //     role: '独立开发',
    //     skills: filterItemsFromStack(skills, ['nuxt', '@m', 'animejs']),
    //     urlTitle: '悦途人 YTROUTDOOR',
    //     url: 'http://ytroutdoor.com/'
    // },
    {
        key: 'elecdl',
        projectName: '国网辽宁大连供电公司法治工作室',
        describe: '为国家电网大连公司开发的法制工作项目。使用 egg.js 作为后端框架，并同时使用模板渲染前端页面。在主机上部署，并在让房间内其它 5 个大屏通过局域网访问主机上部署的服务，实现智慧屏展示的效果。',
        role: '独立开发',
        skills: filterItemsFromStack(skills, ['egg', 'ele']),
    },
    {
        key: 'dena_act',
        projectName: '游戏内 H5 活动页',
        describe: '为 DeNA 旗下手游制作的一系列 H5 活动页，用户登录后读取游戏信息，进行领取礼包等动作。',
        role: '前端开发',
        skills: filterItemsFromStack(skills, ['vue']),
        urlTitle: '示例：圣斗士星矢手游活动页',
        url: 'https://h5.mbgadev.cn/seiya2/galaxy/'
    },
    {
        key: 'dena_pangu',
        projectName: '盘古中台',
        describe: '为 DeNA 内部提供一系列功能的管理系统，包括游戏内数据操作、礼包制作于发放等',
        role: '前端开发',
        skills: filterItemsFromStack(skills, ['vue'])
    }
]

export const skillList: SkillListGroup = [
    {
        key: 'bb',
        type: SkillType.FRONTEND,
        skills: skills.filter((v: SkillItem) => [SkillType.FRONTEND, SkillType.MP, SkillType.UNI].includes(v.type))
    },
    {
        key: 'cc',
        type: SkillType.BACKEND,
        skills: skills.filter((v: SkillItem) => v.type == SkillType.BACKEND)
    },
    {
        key: 'dd',
        type: SkillType.DB,
        skills: skills.filter((v: SkillItem) => v.type == SkillType.DB)
    },
    {
        key: 'ee',
        type: SkillType.SERVER,
        skills: skills.filter((v: SkillItem) => v.type == SkillType.SERVER)
    },
]

