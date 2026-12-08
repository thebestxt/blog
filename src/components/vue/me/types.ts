
export type ProfileTitle = '毕业院校/学历' | '个人网站' | '出生年月' | 'Github' | '联系方式/微信' | '邮箱'

export interface ProfileItem {
    key: string,
    title: ProfileTitle,
    value: string,
    type?: string
}

export type Profile = ProfileItem[]

type InYearMonth = [number, number]
type EndYearMonth = [number, number]

export interface EduData {
    school: string
    level: string
    major: string
    begin: InYearMonth
    finish: EndYearMonth
    ending: string
}

export function getEduString(data: EduData): string {
    return `${data.school}（${data.level}）${data.major}专业，${data.begin[0]}年${data.begin[1]}月入学，${data.finish[0]}年${data.finish[1]}月毕业，${data.ending}学位。`
}

export interface BaseValueLabelDataItem {
    value: string,
    label: string
}
export interface WorkPositionItem extends BaseValueLabelDataItem {
    key: string,
    value: 'php' | 'vue' | 'all' | 'front',
    // label: string,
    color: string
}

export type WorkPositions = WorkPositionItem[]

// export function findWorkPosition(stack: WorkPositions, niddle: WorkPositionItem['value']): WorkPositionItem {
//     return stack.find(v => v.value == niddle) as WorkPositionItem
// }

export interface WorkItem {
    key: string,
    companyName: string,
    during: [
        [number, number],
        [number, number] | 'today'
    ],
    position: WorkPositionItem,
    content: string,
    leaveReason?: LeaveReasonItem
}


export enum SkillType {
    BACKEND     = '后端',
    FRONTEND    = '前端',
    DB          = '数据库',
    SERVER      = '服务器及运维',
    UNI         = '跨平台开发',
    MP          = '小程序',
}

export enum SkillCategory {
    LANG        = '语言',
    FRAMEWORK   = '框架',
    UI          = '样式库',
    SDK         = '类库',
    TOOL        = '工具',
    CLI         = '命令行工具',
    CICD        = 'CI/CD',
    COMPOSE     = '服务' 
}

export interface SkillItem extends BaseValueLabelDataItem {
    key: string,
    label: string,
    value: string,
    type: SkillType,
    category?: SkillCategory
}
export type Skills = SkillItem[]

export interface ProjectItem {
    key: string,
    projectName: string,
    describe: string,
    role: string,
    skills: SkillItem[],
    urlTitle?: string,
    url?: string
}

export type Projects = ProjectItem[]

// export function findSkillItem(stack: Skills, niddle: SkillItem['value']): SkillItem {
//     return stack.find(v => v.value == niddle) as SkillItem
// }

export function findItemFromStack<STACKItem extends BaseValueLabelDataItem>(stack: STACKItem[], niddle: STACKItem['value']): STACKItem {
    return stack.find(v => v.value == niddle) as STACKItem
}
export function filterItemsFromStack<STACKItem extends BaseValueLabelDataItem>(stack: STACKItem[], niddle: STACKItem['value'][]): STACKItem[] {
    return stack.filter(v => niddle.includes(v.value)) as STACKItem[]
}

export interface SkillListGroupItem {
    key: string,
    type: SkillType,
    skills: Skills
}

export type SkillListGroup = SkillListGroupItem[]

export interface LeaveReasonItem {
    label: string,
    value: string
}

export type LeaveReasons = LeaveReasonItem[]