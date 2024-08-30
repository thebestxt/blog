<script setup>
import { ElInput, ElButton, ElMessage, ElTooltip } from 'element-plus'
import { ref, computed } from 'vue'

const text = ref('')

// #region snippet
const b64Encode = () => {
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
            placeholder="在这里输入字符串"
            :autosize="{ minRows: 10 }">
        </ElInput>
        <div class="funcs">
            <ElButton type="danger" size="small" @click="clean">清除内容</ElButton>
            <ElButton type="primary" size="small" @click="b64Encode">编码为base64</ElButton>
            <ElButton type="primary" size="small" @click="b64Decode">从base64解码</ElButton>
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