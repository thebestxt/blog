<script setup>
import { ref } from 'vue'
import data from './data.js'
import { ElTabs, ElTabPane } from 'element-plus'

const activeTab = ref(data[0].value)
</script>

<template>
    <el-tabs v-model="activeTab" class="acg-container">
        <el-tab-pane
            v-for="(v, k) in data"
            :key="k"
            :label="v.label"
            :name="v.value">
            {{ v.items }}
        </el-tab-pane>
    </el-tabs>
</template>