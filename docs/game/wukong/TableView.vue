<script setup>
import { computed, ref, onMounted } from 'vue'
import { ElTabs, ElTabPane, ElDialog } from 'element-plus'

const props = defineProps({
    category: {
        type: String,
        default: ''
    },
    data: {
        type: Object,
        default: () => ([])
    }
})

const wukongDataUrlPrefix = ref("https://thebestxt.cc/wukong-data/dist")
// const wukongDataUrlPrefix = ref("http://localhost:5173/wukong-data/dist")
const displayMode = computed(() => {
    switch (props.category) {
        case 'award_ps':
        case 'babys':
        case 'medicine_design':
        case 'seeds':
        case 'metals': return 1
        case 'namebook':
        case 'armors':
        case 'wines': return 2
        case 'rubys':
        case 'weapons':
        case 'changes':
        case 'sprites':
        case 'importants':
        case 'magics':  return 3

        case 'categorys':
        default: return 0
    }
})

const mode2Model = ref('first')
const mode2DialogContent = ref({})
const mode2DialogShow = ref(false)

const handleMode2ItemClick = v => {
    mode2DialogContent.value = v
    mode2DialogShow.value = true
}
const mode3DialogContent = ref({})
const mode3DialogShow = ref(false)
const handleMode3ItemClick = v => {
    mode3DialogContent.value = v
    mode3DialogShow.value = true
}

const processImageUrl = url => {
    console.log('props.category', props.category)
    
    switch (props.category) {
        case 'namebook': 
            return `${wukongDataUrlPrefix.value}/namebook_${mode2Model.value}/${url}`
        case 'rubys':
        case 'weapons':
        case 'armors':
        case 'babys':
        case 'changes': 
        case 'sprites':
        case 'wines':
        case 'importants':
        case 'magics':
        case 'medicine_design':
        case 'seeds':
        case 'metals':
            return `${wukongDataUrlPrefix.value}/${url}`
        case 'award_ps': 
            return `/wukong/${url}`
        default:
            return url
    }
}
const processOriginUrl = url => {
    if (url.indexOf('gamersky') > -1) {
        return '整理自游民星空'
    }
    if (url.indexOf('bwiki') > -1) {
        return '整理自B站黑神话：悟空WIKI'
    }
    return ""
}
const processContent = v => {
    switch (displayMode.value) {
        case 2: {
            return [
                v.type,
                v.content,
                props.category === 'wines' ? v.level : ''
            ].join("\n\n").replaceAll("\n", '<div style="margin-bottom: 10px;"></div>')
        }
        case 3: {
            let arr = []
            if (v.level) {
                arr.push(v.level)
            }
            if (v.text) {
                arr.push(`「${v.text}」`)
            }
            
            if (v.effect) {
                if (typeof v.effect == 'string') {
                    arr.push("<span class=\"dialog-title\">·属性</span>\n" + v.effect)
                } else {
                    arr.push("<span class=\"dialog-title\">·属性</span>\n" + v.effect.join("\n"))
                }
            }
            if (v.content) {
                arr.push("<span class=\"dialog-title\">·获取方式</span>\n" + v.content)
            }
            if (v.from) {
                let text = ''
                switch (props.category) {
                    case 'changes': text = '获取方式'; break
                    default: text = '获取方式';
                }
                if (typeof v.from === 'string')  {
                    arr.push(`<span class=\"dialog-title\">·${text}</span>\n` + v.from)
                } else {
                    arr.push(`<span class=\"dialog-title\">·${text}</span>\n` + v.from.join("\n\n"))
                }
            }
            if (v.skills) {
                arr.push("<span class=\"dialog-title\">·技能</span>\n" + v.skills.map(vv => `- ${vv.name}\n${vv.desc}\n\n`).join("\n"))
            }
            if (v.eggs) {
                arr.push(`<span class=\"dialog-title\">·彩蛋</span>\n` + v.eggs.join("\n"))
            }
            if (v.skill && v.skill.length > 0) {
                arr.push("<span class=\"dialog-title\">·加点强化</span>\n" + v.skill.map(vv => `- ${vv.name}\n${vv.desc}\n\n`).join("\n"))
            }

            return arr.join("\n\n").replaceAll("\n", '<div style="margin-bottom: 10px;"></div>')
        }

        default: return v.content.replaceAll("\n", '<div style="margin-bottom: 15px;"></div>')
    }
}
onMounted(() => {
    if (displayMode.value === 2) {
        mode2Model.value = props.data[0].value
    }
})
</script>

<template>
    <div class="wukong-wiki-container">
        <div class="table-type-1" v-if="displayMode === 1">
            <div class="summary">列表共 {{ props.data.length }} 项</div>
            <div
                v-for="(v, k) in props.data"
                :key="k"
                class="awardsps-item">
                <img class="left-img" :src="processImageUrl(v.img)"></img>
                <div class="right">
                    <div class="title">{{ v.title }}</div>
                    <div class="desc">{{ v.desc }}</div>
                </div>
            </div>
        </div>

        <el-tabs v-model="mode2Model" class="table-type-2" v-if="displayMode === 2">
            <el-tab-pane
                v-for="(v, k) in props.data"
                :key="k"
                :label="v.label"
                :name="v.value">
                <div
                    class="namebook-list">
                    <div
                        v-for="(vv, kk) in v.items"
                        :key="kk"
                        class="namebook-item"
                        @click="handleMode2ItemClick(vv)">
                        <img
                            class="namebook-item-image"
                            :src="processImageUrl(vv.img)"
                            mode="aspectFit">
                        </img>
                        <div v-show="props.category !== 'namebook'" class="namebook-name">{{ vv.name }}</div>
                    </div>
                </div>
            </el-tab-pane>
            <el-dialog
                :title="mode2DialogContent.name"
                v-model="mode2DialogShow">
                <div class="dialog-inner">
                    <img class="dialog-img" :src="processImageUrl(mode2DialogContent.img)"></img>
                    <div class="content" v-html="processContent(mode2DialogContent)"></div>
                    <!-- <div class="originUrl">{{ processOriginUrl(mode2DialogContent.originUrl) }}</div> -->
                </div>
            </el-dialog>
        </el-tabs>

        <div class="table-type-3" v-if="displayMode === 3">
            <div class="summary">列表共 {{ props.data.length }} 项</div>
            <div
                v-for="(v, k) in props.data"
                :key="k"
                class="awardsps-item"
                @click="handleMode3ItemClick(v)">
                <img class="left-img" :src="`${processImageUrl(v.img)}`"></img>
                <div class="right">
                    <div class="title">{{ v.name }}</div>
                    <div class="desc">{{ v.text }}</div>
                </div>
            </div>
            <el-dialog
                :title="mode3DialogContent.name"
                v-model="mode3DialogShow">
                <div class="dialog-inner">
                    <img class="dialog-img" :src="processImageUrl(mode3DialogContent.img)"></img>
                    <div class="dialog-right">
                        <div class="content" v-html="processContent(mode3DialogContent)"></div>
                        <!-- <div class="originUrl">{{ processOriginUrl(mode2DialogContent.originUrl) }}</div> -->
                    </div>
                </div>
            </el-dialog>
        </div>
    </div>
</template>
<style lang="scss">
@mixin dialog-inner {
    width: 80%;
    height: 80%;
    color: #7e6531;
    border-radius: 20rpx;
    display: flex;
    flex-direction: row;
    
    .dialog-img {
        margin-left: 10%;
        height: 250px
    }
    
    .content {
        margin-left: 10%;
    }
    .dialog-right {
        width: 50%;
        margin-left: 10%;
        .dialog-title {
            font-family: 'yunfeng';
        }
        .title {
            font-size: xx-large;
            text-align: center;
            font-family: 'yunfeng';
        }
        .content {
            margin-top: 20px;
            flex-grow: 1;
            width: 100%;
            font-size: small;
        }
        .originUrl {
            width: calc(100% - 70px);
            margin: 20px 10px 70px 15px;
            text-wrap: wrap;
            color: gray;
            font-size: xx-small;
        }
        .content,
        .level {
            margin-top: 10px;
        }
    }
}
.table-type-1,
.table-type-3 {
    display: flex;
    flex-direction: column;
    margin-top: 50px;

    .summary {
        font-size: small;
        color: gray;
    }

    .awardsps-item {
        width: 100%;
        height: 100px;
        display: flex;
        flex-direction: row;
        align-items: center;
        border-radius: 10px;
        margin-bottom: 10px;
        background-color: #efeff5;

        &:not(:last-of-type) {
            // border-bottom: solid 1px rgba($color: #897038, $alpha: 0.5);
            margin-bottom: 20px;
        }
        .left-img {
            width: 55px;
            height: 55px;
            margin-left: 30px;
        }
        .right {
            display: flex;
            flex-direction: column;
            color: #111110;
            margin-left: 20px;

            .title {
                font-weight: 700;
                font-size: medium;
            }
            .desc {
                font-size: small;
            }
        }
    }
}
.table-type-2 {
    .namebook-list {
        width: 100%;
        margin-top: 30px;
        display: flex;
        flex-direction: row;
        justify-content: space-around;
        flex-wrap: wrap;
        // background-color: #121211;
        z-index: 10;

        .namebook-item {
            width: 23%;
            margin-bottom: 20px;
            cursor: pointer;

            &:nth-of-type(odd) {
                
            }
            .namebook-item-image {
                width: 100%;
            }
            .namebook-name {
                font-family: 'yunfeng';
                text-align: center;
            }
        }
    }
    .dialog-inner {
        @include dialog-inner; 
    }
}
.table-type-3 {
    .awardsps-item {
        cursor: pointer;
    }
    .dialog-inner {
        @include dialog-inner; 

        .dialog-img {
            height: 200px;
        }
    }
}
.el-dialog__title {
    font-family: 'yunfeng';
}
.el-dialog__body {
    height: 60vh;
    overflow-y: scroll;
}
</style>