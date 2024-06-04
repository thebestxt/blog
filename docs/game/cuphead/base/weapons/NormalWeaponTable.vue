<script setup lang="ts">
import { weapons } from './data'
</script>

<template>
    <div class="normal-weapon-table-container">
        <table>
            <tr>
                <td>武器名</td>
                <td>价格</td>
                <td>描述</td>
                <td>特殊攻击</td>
            </tr>
            <tr
                v-for="(v, k) in weapons"
                :key="k">
                <td>{{ v.name }}</td>
                <td>{{ v.price }}</td>
                <td>{{ v.describe }}</td>
                <td>{{ v.special }}</td>
            </tr>
        </table>
    </div>
</template>