<script setup>
import { ElInput, ElButton, ElMessage, ElTooltip } from 'element-plus'
import { ref, computed } from 'vue'

const text = ref('')
const tipContent = ref('')

// #region snippet
const zip = () => {
    try {
        text.value = JSON.stringify(JSON.parse(text.value))
    } catch (e) {
        ElMessage.error(e.message)
    }
}
const unzip = () => {
    try {
        text.value = JSON.stringify(JSON.parse(text.value), null, 4)
    } catch (e) {
        ElMessage.error(e.message)
    }
}
const len = computed(() => text.value.length)

const encodeN = () => {
    text.value = text.value.replaceAll('"', '\\"')
}
const decodeN = () => {
    text.value = text.value.replaceAll('\\"', '"')
}
const b64Encode = () => {
    zip()
    text.value = btoa(text.value)
}
const b64Decode = () => {
    text.value = atob(text.value)
    unzip()
}
const clean = () => {
    text.value = ''
}
// #endregion snippet
</script>

<template>
    <div class="json-formatter-container">
        <ElInput
            v-model="text"
            type="textarea"
            :rows="10"
            placeholder="在这里输入JSON字符串"
            :autosize="{ minRows: 10 }">
        </ElInput>
        <div class="leng">字符串长度:{{ len }}</div>
        <div class="funcs">
            <ElButton type="danger" size="small" @click="clean">清除内容</ElButton>
            <ElButton type="primary" size="small" @click="unzip">格式化</ElButton>
            <ElButton type="primary" size="small" @click="zip">压缩</ElButton>
            <ElButton type="primary" size="small" @click="encodeN">转义</ElButton>
            <ElButton type="primary" size="small" @click="decodeN">清除转义</ElButton>
            <ElButton type="primary" size="small" @click="b64Encode">压缩并编码为base64</ElButton>
            <ElButton type="primary" size="small" @click="b64Decode">从base64解码并格式化</ElButton>
        </div>
    </div>
</template>

<style lang="scss">
.json-formatter-container {
    margin-top: 20px;

    .leng {
        font-size: small;
        color: gray;
    }
    .funcs {
        margin-top: 20px;
    }
}
</style>