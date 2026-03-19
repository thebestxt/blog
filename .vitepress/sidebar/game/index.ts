import Base from './base'
import Wukong from './wukong'
import Cuphead from './cuphead'
import Tft from './tft'

export default {
    '/game/': {
        base: '/game/',
        items: [ ...Base ]
    },
    '/game/wukong/': {
        base: '/game/wukong/',
        items: [ ...Wukong ]
    },
    '/game/cuphead/': {
        base: '/game/cuphead/',
        items: [ ...Cuphead ]
    },
    // '/game/tft/': {
    //     base: '/game/tft/',
    //     items: [ ...Tft ]
    // },
    // 再有其他文档，在这更新一个前缀url，把所有下属的目录都放在其它文件中，导入到这里
}