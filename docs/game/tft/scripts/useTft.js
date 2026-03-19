import { ref, onMounted } from 'vue'
import _versions from '../versions'
import { useRoute, useRouter } from 'vitepress'
import { ElMessage } from 'element-plus'

// 整个当 tft 核心响应式
export function useTft() {
    const currentVersion = ref(_versions[0].season)
    const versions = ref(_versions)
    const showVersionSelect = ref(false)

    /**
     * 决定侧边栏的下拉是否显示
     */
    const checkRouteShowSelect = () => {
        const router = useRouter()
        const route = useRoute()
        if (route.path.indexOf('game/tft') > -1) {
            showVersionSelect.value = true
        }
        // router.onAfterRouteChanged = to => {
        //     console.log('to', to);
            
        //     if (to.indexOf('game/tft') > -1) {
        //         showVersionSelect.value = true
        //     } else {
        //         showVersionSelect.value = false
        //     }
        // }
    }

    /**
     * 校验数据分类名
     * @param {*} category 
     * @returns 
     */
    const validateDataCategory = category => {
        return ['chess', 'equip', 'race', 'trait'].includes(category)
    }

    /**
     * 从 json 加载数据，顺便用 name 去重
     * @param {*} category 
     * @param {*} version 
     * @returns 
     */
    const loadData = (category, version = null) => {
        if (!validateDataCategory(category)) {
            ElMessage.error(`不允许的数据分类：${category}`)
            return
        }
        if (version === null) {
            version = currentVersion.value
        }
        return new Promise((resolve, reject) => {
            import(`../${version}/data/${category}.json`).then(res => {
                const resData = Object.values(res.data).reduce((pre, cur) => {
                    if (!pre.map(v => v.name).includes(cur.name)) {
                        pre.push(cur)
                    }
                    return pre
                }, [])
                resolve(resData)
            }).catch(e => reject(e))
        })
    }

    /**
     * 合并棋子数据
     * @param {*} chesses loadData 加载的全部棋子数据
     */
    const mergeChessData = chesses => {
        return chesses.filter(v => v.class !== '-1' || v.species !== '-1').reduce((pre, cur) => {
            const xtChessLv = cur.id.slice(0, 1)
            const xtChessId = cur.id.slice(1)
            const findExist = pre.find(v => v.xtChessId === xtChessId)
            if (findExist) {
                findExist.children.push({...cur, xtChessLv})
            } else {
                pre.push({
                    xtChessId,
                    name: cur.name,
                    picture: cur.picture,
                    species: cur.species,
                    class: cur.class,
                    skillIcon: cur.skillIcon,
                    skillName: cur.skillName,
                    skillDesc: cur.skillDesc,
                    skillValueDesc: cur.skillValueDesc,
                    children: [
                        { ...cur, xtChessLv }
                    ]
                })
            }
            return pre
        }, [])
    }

    /**
     * 羁绊的颜色模板
     */
    const colorTemplate = {
        lv1: { bg: '#785141', border: '#9C674F', color: '#fff'}, // 铜
        lv2: { bg: '#818181', border: '#A6A39A', color: '#fff'}, // 银
        lv3: { bg: '#A88C4E', border: '#C1AB5D', color: '#fff'}, // 金
        lv4: { bg: '#DBF5F1', border: '#81D7CE', color: '#000'}, // 彩
    }
    
    /**
     * 羁绊的颜色
     */
    const numListToColors = {
        '3|5|7|10': [
            colorTemplate.lv1,
            colorTemplate.lv2,
            colorTemplate.lv3,
            colorTemplate.lv4,
        ],
        '3|5|7': [
            colorTemplate.lv1,
            colorTemplate.lv2,
            colorTemplate.lv3,
        ],
        '2|4|6': [
            colorTemplate.lv1,
            colorTemplate.lv2,
            colorTemplate.lv3,
        ],
        '2|3|4': [
            colorTemplate.lv1,
            colorTemplate.lv2,
            colorTemplate.lv3,
        ],
        '3|4|5': [
            colorTemplate.lv1,
            colorTemplate.lv2,
            colorTemplate.lv3,
        ],
        '1|2|3|4|5|6|7': [
            colorTemplate.lv1,
            colorTemplate.lv2,colorTemplate.lv2,colorTemplate.lv2,
            colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,
        ],
        '1': [
            colorTemplate.lv3
        ],
        '3|4': [
            colorTemplate.lv1,
            colorTemplate.lv3,
        ],
        'default': [
            colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,colorTemplate.lv3,
        ]
    }

    const priceToColor = [
        '#273138',
        '#273138',
        '#377641',
        '#3C6DA5',
        '#B4288D',
        '#CC9036'
    ]
    
    /**
     * 获取棋子和职业
     * @param speciesStr    特质字符串 带竖线分割的
     * @param clazz         职业id，json里叫 class
     */
    const findChessSpecies = (traitData, speciesStr, clazz) => {
        return {
            species: traitData.filter(v => speciesStr.split('|').includes(v.checkId)),
            classes: traitData.filter(v => v.checkId === clazz)
        }
    }

    /**
     * 处理描述
     * @param desc2 
     * @param checkId 304的时候是圣灵使者，需要特殊处理//貌似也不用特殊处理
     */
    const processDesc2 = (desc2, checkId) => {
        let [desc, extra] = desc2.split('  ')
        if (desc.indexOf('|') === -1) {
            desc = `(1)${desc}`
        }
        const lvs = desc.split('|').map(v => {
            const [lv, dsc] = v.split(')')
            return {
                num: lv.replaceAll('(', ''),
                desc: dsc
            }
        })
        return {
            lvs,
            extra
        }
    }

    /**
     * 处理装备描述
     * @param {*} desc 
     * @returns 
     */
    const processEquipDesc = desc => {
        return desc.split('  ')
    }

    const findEquipById = (id, equips) => {
        return equips.find(v => v.id === id) || {}
    }

    onMounted(() => {
        checkRouteShowSelect()
    })

    return {
        showVersionSelect,
        versions,
        currentVersion,
        loadData,
        numListToColors,
        priceToColor,
        mergeChessData,
        findChessSpecies,
        processDesc2,
        processEquipDesc,
        findEquipById,
    }
} 