<script setup>
import { ref, computed } from 'vue'
import { ElButton, ElMessage, ElTag } from 'element-plus'
import data from './data/index.js'

const currNameIndex = ref(-1)
const handleNameClick = index => {
    currNameIndex.value = index
    currentDateIndex.value = -1
}

const dateList = computed(() => {
    if (currNameIndex.value == -1) {
        return []
    }
    const findList = data[currNameIndex.value]
    if (findList && findList.items) {
        return findList.items.map(v => v.label)
    }
})
const currentDateIndex = ref(-1)
const handleDateClick = index => {
    list.value = []
    currentDateIndex.value = index
    try {
        const findList = data[currNameIndex.value].items[currentDateIndex.value].items
        list.value = findList
    } catch (e) {
        console.error(e)
        
        ElMessage.error("出错了")
        list.value = []
    }
}

const list = ref([])

// JPG: 212, MOV: 614, mp4: 1, HEIC: 1245, MP4: 18, PNG: 12
const sourceType = fileurl => {
    if (['HEIC', 'JPG', 'PNG'].includes(fileurl.split('.').at(-1))) {
        return 'image'
    }

    if (['MOV', 'mp4', 'MP4'].includes(fileurl.split('.').at(-1))) {
        return 'video'
    }

    return 'unknown'
}

const heic2Png = (heicImageSrc, callback) => {
  
}
</script>

<template>
    <div class="album-backup-container">
        <div class="name-row">
            <h5>要看谁的：</h5>
            <el-button
                v-for="(v, k) in data"
                :type="k == currNameIndex ? 'primary' : ''"
                @click="handleNameClick(k)">
                {{ v.label }}
            </el-button>
        </div>
        <div class="date-row">
            <h5 v-show="dateList.length > 0">看哪次备份的：</h5>
            <el-button
                v-for="(v, k) in dateList"
                :type="k == currentDateIndex ? 'primary' : ''"
                @click="handleDateClick(k)">
                {{ v }}
            </el-button>
        </div>
        <div class="list">
            <template v-for="(v, k) in list" :key="k">
                <div
                    v-if="sourceType(v) == 'image'"
                    class="list-item"
                    :style="{backgroundImage: `url(${v})`}">
                    {{ k }}
                </div>
                <video v-if="sourceType(v) == 'video'" :src="v"></video>
                {{ v }}
            </template>
            
        </div>
    </div>
</template>

<style lang="scss">
.album-backup-index {

    .album-backup-container {
        width: 100%;
        height: 80vh;
        overflow-y: scroll;
        padding: 20px;

        .list {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            justify-content: space-around;

            .list-item {
                width: 25%;
                height: 100px;
                background-color: #efeff5;
                margin: 10px;
            }
        }
    }
}
</style>