import { DefaultTheme } from "vitepress";

export const toolboxList: DefaultTheme.SidebarItem[] = [
    {
        text: 'JSON 格式化工具',
        link: 'json/'
    },
    {
        text: 'Base64 编码解码',
        link: 'base64/'
    }
]

const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: '工具箱',
        link: '/',
    },
    ...toolboxList
]

export default sidebar