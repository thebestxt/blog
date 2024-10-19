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

// const wukongDataUrlPrefix = ref("https://thebestxt.cc/wukong-data/dist")
const wukongDataUrlPrefix = ref("http://localhost:5173/wukong-data/dist")
const displayMode = computed(() => {
    switch (props.category) {
        /**
         * 视图类型1：成就
         * 小列表
         */
        case 'award_ps': return 1
        case 'namebook': return 2
        case 'armors':
        case 'babys':
        case 'categorys':
        case 'changes':
        case 'gourds':
        case 'importants':
        case 'in_wine':
        case 'magics':
        case 'medicine_design':
        case 'metals':
        case 'rubys':
        case 'seeds':
        case 'sprites':
        case 'weapons':
        case 'wine': return 0
    }
})

const mode2Model = ref('first')
const mode2DialogContent = ref({})
const mode2DialogShow = ref(false)
const handleMode2ItemClick = v => {
    mode2DialogContent.value = v
    mode2DialogShow.value = true
}

const processImageUrl = url => {
    if (props.category === 'namebook') {
        return `${wukongDataUrlPrefix.value}/namebook_${mode2Model.value}/${url}`
    } else {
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
    return v.replaceAll("\n", '<div style="margin-bottom: 15px;"></div>')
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
                <img class="left-img" :src="`https://thebestxt.cc/wukong/${v.img}`"></img>
                <div class="right">
                    <div class="title">{{ v.title }}</div>
                    <div class="desc">{{ v.desc }}</div>
                </div>
            </div>
        </div>

        <el-tabs v-model="mode2Model" class="table-type-2">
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
                    </div>
                </div>
            </el-tab-pane>
            <el-dialog
                :title="mode2DialogContent.name"
                v-model="mode2DialogShow">
                <div class="dialog-inner">
                    <img class="dialog-img" :src="processImageUrl(mode2DialogContent.img)"></img>
                    <div class="content" v-html="processContent(mode2DialogContent.content)"></div>
                    <!-- <div class="originUrl">{{ processOriginUrl(mode2DialogContent.originUrl) }}</div> -->
                </div>
            </el-dialog>
        </el-tabs>
    </div>
</template>
<style lang="scss">
.table-type-1 {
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
        }
    }
    .dialog-inner {
            width: 80%;
            height: 80%;
            color: #7e6531;
            border-radius: 20rpx;
            display: flex;
            flex-direction: row;
            
            .title {
                font-size: xx-large;
                text-align: center;
                font-family: 'yunfeng';
            }
            .dialog-img {
                margin-left: 10%;
                height: 250px
            }
            .content {
                margin-top: 50rpx;
                flex-grow: 1;
                width: 80%;
                margin-left: 10%;
                font-size: small;
            }
            .originUrl {
                width: calc(100% - 100rpx);
                margin: 50rpx 40rpx 100rpx 40rpx;
                text-wrap: wrap;
                color: gray;
                font-size: xx-small;
            }
        }
}
</style>