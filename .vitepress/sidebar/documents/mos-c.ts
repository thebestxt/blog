import { DefaultTheme } from "vitepress"

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '← 文档站',
        link: '../',
    },
    {
        text: '关于：C 语言入门代码书',
        link: 'about',
    },
    {
        text: '封面',
        link: 'face.md',
    },
    {
        text: '目录',
        link: 'contents.md',
    },
    {
        text: '摘要和关键字',
        link: 'abs.md',
    },
    {
        text: '第一部分：概述',
        collapsed: false,
        items: [
            { text: '一、C 语言概述', link: '1.md#1' },
            { text: '二、算法', link: '1.md#2' },
        ]
    },
    {
        text: '第二部分：数据类型与表达式',
        collapsed: false,
        items: [
            { text: '一、数据类型', link: '2.md#1' },
            { text: '二、运算符', link: '2.md#2' },
            { text: '三、语句', link: '2.md#3' },
            { text: '四、输入与输出', link: '2.md#4' },
            { text: '五、练习题', link: '2.md#5' },
        ]
    },
    {
        text: '第三部分：流程控制',
        collapsed: false,
        items: [
            { text: '一、选择结构', link: '3.md#1' },
            { text: '二、循环结构', link: '3.md#2' },
            { text: '三、练习题', link: '3.md#3' },
        ]
    },
    {
        text: '第四部分：函数与程序的模块化设计',
        collapsed: false,
        items: [
            { text: '一、函数概述', link: '4.md#1' },
            { text: '二、函数的定义', link: '4.md#2' },
            { text: '三、函数的声明与调用', link: '4.md#3' },
            { text: '四、函数的递归调用', link: '4.md#4' },
            { text: '五、局部变量与全局变量', link: '4.md#5' },
            { text: '六、变量的声明与定义', link: '4.md#6' },
        ]
    },
    {
        text: '第五部分：数组',
        collapsed: false,
        items: [
            { text: '一、一维数组', link: '5.md#1' },
            { text: '二、二维数组与引申', link: '5.md#2' },
            { text: '三、字符数组', link: '5.md#3' },
            { text: '四、练习题', link: '5.md#4' },
        ]
    },
    {
        text: '第六部分：指针初步',
        collapsed: false,
        items: [
            { text: '一、指针概述', link: '6.md#1' },
            { text: '二、定义与引用指针', link: '6.md#2' },
            { text: '三、指针与数组', link: '6.md#3' },
            { text: '四、练习题', link: '6.md#4' },
        ]
    },
    {
        text: '第七部分：自定义数据类型',
        collapsed: false,
        items: [
            { text: '一、结构体的概念与定义', link: '7.md#1' },
            { text: '二、结构体类型的变量', link: '7.md#2' },
            { text: '三、结构体数组', link: '7.md#3' },
            { text: '四、结构体与指针的结合', link: '7.md#4' },
            { text: '五、枚举类型 enum ', link: '7.md#5' },
            { text: '六、其他的自定义类型', link: '7.md#6' },
            { text: '七、练习题', link: '7.md#7' },
        ]
    },
    {
        text: '第八部分：附录',
        collapsed: false,
        items: [
            { text: '附录1：ASCII码对照表', link: '8.md#1' },
            { text: '附录2：C语言中的关键字', link: '8.md#2' },
            { text: '附录3：参考文献', link: '8.md#3' },
        ]
    },
    {
        text: '第九部分：后记',
        link: '9.md'
    },
]

export default sidebar