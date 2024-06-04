<script setup lang="ts">
import { levels } from './data'

</script>
<template>
    <div class="award-level-table-container">
        <table>
            <tr>
                <td>品级</td>
                <td>PS 平台</td>
                <td>NS 平台</td>
            </tr>
            <template v-for="(v, k) in levels" :key="k">
                <tr>
                    <td>{{ v.level }}</td>
                    <td>
                        {{ v.psDescribe }}
                    </td>
                    <td>{{ v.nsDescribe }}</td>
                </tr>
            </template>
            
        </table>
    </div>
</template>