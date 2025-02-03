<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElCard, ElImage } from 'element-plus'
import moment from 'moment'

const url = 'https://mynbxuanbro.thebestxt.cc/blog/memo'

const list = ref([])

const main = async () => {
    const _res = await fetch(url)
    const res = await _res.json()
    if (res.code !== 200) {
        ElMessage.error('请求出错')
        return
    }

    list.value = res.data.memos
    console.log(list.value);
    
}

const formatDate = v => moment(v).format('YYYY/MM/DD, hh:mm:ss a')

const formatContent = v => {
    // 先替换换行符
    let content = v.replaceAll("\n", '<br/>')
    
    // URL 正则匹配模式
    const urlPattern = /(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g
    
    // 替换 URL 为可点击的链接
    content = content.replace(urlPattern, url => 
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`
    )
    
    return content
}
const formatResource = v => `https://moment.thebestxt.cc/file/${v.name}/${v.filename}?thumbnail=true`

onMounted(() => {
    main()
})
</script>

<template>
    <div class="memo-container">
        <el-card
            v-for="(v, k) in list"
            :key="k"
            class="row">
            <span class="content" v-html="formatContent(v.content)"></span>
            <div class="images" v-if="v.resources">
                <el-image
                    class="image-item"
                    v-for="(vv, kk) in v.resources"
                    :key="kk"
                    :src="formatResource(vv)"
                    :alt="vv.filename"
                    :zoom-rate="1.2"
                    :max-scale="7"
                    :min-scale="0.2"
                    :preview-src-list="v.resources.map(vv => formatResource(vv))"
                    :initial-index="kk"
                    fit="cover"
                />
            </div>
            <div class="time">{{ formatDate(v.displayTime) }}</div>
        </el-card>
    </div>
</template>

<style lang="scss">
.memo-container {
    margin-top: 20px;
    .row {
        margin-bottom: 20px;

        .content {
            font-size: medium;
            a {
                color: #409EFF;
                text-decoration: none;
                &:hover {
                    text-decoration: underline;
                }
            }
        }
        .time {
            font-size: xx-small;
            border-top: solid 1px #666;
            padding-top: 2px;
            margin-top: 10px;
            color: #666;
        }
        .images {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;

            .image-item {
                width: 33%;
                aspect-ratio: 1 / 1;
                object-fit: contain;
            }
        }
    }
}
</style>