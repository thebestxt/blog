<script setup lang="ts">
import { planeWeapons } from './data'
</script>

<template>
    <div class="normal-weapon-table-container">
        <table>
            <tr>
                <th colspan="2">武器名</th>
                <th>茶杯头使用</th>
                <th>圣杯小姐使用</th>
            </tr>
            <template v-for="(v, k) in planeWeapons" :key="k">
                <tr>
                    <th rowspan="2">{{ v.name }}</th>
                    <th>普通攻击</th>
                    <td>{{ v.cuphead.describe }}</td>
                    <td>{{ v.chalice.describe }}</td>
                </tr>
                <tr>
                    <!-- <td></td> -->
                    <th>特殊攻击</th>
                    <td>{{ v.cuphead.special }}</td>
                    <td>{{ v.chalice.special }}</td>
                </tr>
            </template>
            
        </table>
    </div>
</template>