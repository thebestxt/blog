<script setup>
    import data from './data.js'
</script>
<template>
    <table>
        <tr>
            <th>#</th>
            <th>起止时间</th>
            <th>手机号</th>
            <th>地区</th>
            <th>地址</th>
            <th>邮政编码</th>
        </tr>
        <tr
            v-for="(v, k) in data"
            :key="k">
            <td>{{ v.title }}</td>
            <td>{{v.time.join('-')}}</td>
            <td>{{ v.mobile }}</td>
            <td>{{ v.address }}</td>
            <td>{{ v.position }}</td>
            <td>{{ v.postcode }}</td>
        </tr>
    </table>
</template>