<script setup>
import { ref } from 'vue'
import data from './data.js'

const imageUrlPrefix = ref('https://image-space.thebestxt.cc/website/')
</script>

<template>
    <table>
        <tr>
            <th>类型</th>
            <th>日期</th>
            <th>设备名及型号</th>
            <th>图片</th>
        </tr>
        <template v-for="(v, k) in data" :key="k">
            <tr>
                <td :rowspan="v.items.length.toString()">{{ v.label }}</td>
                <td>{{ v.items[0].date }}</td>
                <td>{{ v.items[0].title }}</td>
                <td>
                    <img class="device-image" :src="`${imageUrlPrefix}${v.items[0].image}`" alt="">
                </td>
            </tr>
            <tr v-for="(vv, kk) in v.items.filter((vvv, kkk) => kkk > 0)" :key="kk">
                <td>{{ vv.date }}</td>
                <td>{{ vv.title }}</td>
                <td>
                    <img class="device-image" :src="`${imageUrlPrefix}${vv.image}`" alt="">
                </td>
            </tr>
        </template>
    </table>
</template>

<style lang="scss">
.device-image {
    width: 100px;
}
</style>