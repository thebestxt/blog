<script setup lang="ts">
import { awards } from './data'

function calcNameUrl(url: string): string {
    if (url.substring(0, 1) === '/') {
        return url
    } else {
        return `/game/cuphead/boss/${url}/#award`
    }
}
</script>
<template>
    <div class="award-table-container">
        <table>
            <tr>
                <td>序号</td>
                <td>奖杯名</td>
                <td>达成条件</td>
                <td>品级</td>
            </tr>
            <template v-for="(v, k) in awards" :key="k">
                <tr v-if="k === 29">
                    <td colspan="4">
                        DLC  1
                    </td>
                </tr>
                <tr v-if="k === 41">
                    <td colspan="4">
                        DLC  2
                    </td>
                </tr>
                <tr>
                    <td>{{ k - 0 + 1 }}</td>
                    <td>
                        <a v-if="v.url" :href="calcNameUrl(v.url)">{{ v.name }}</a>
                        <span v-else>{{ v.name }}</span>
                    </td>
                    <td>{{ v.describe }}</td>
                    <td>{{ v.level.level }}</td>
                </tr>
            </template>
            
        </table>
    </div>
</template>