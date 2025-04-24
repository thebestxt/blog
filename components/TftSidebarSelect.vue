<script setup>
import { ElSelect, ElOption } from 'element-plus'
import { useTft } from '../docs/game/tft/scripts/useTft'
const tft = useTft()

console.log('tft.showVersionSelect', tft.showVersionSelect)

</script>
<template>
    <div class="tft-sidebar-select-container">
        <el-select v-show="tft.showVersionSelect.value" v-model="tft.currentVersion.value">
            <el-option
                v-for="(v, k) in tft.versions.value"
                :key="k"
                :value="v.season"
                :label="v.seasonTitle">
                {{ v.seasonTitle }}
            </el-option>
        </el-select>
    </div>
</template>
<style lang="scss">
.tft-sidebar-select-container {
    margin-top: 15px;
}
</style>