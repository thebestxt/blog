<script setup>
const props = defineProps(['src'])
</script>

<template>
    <a target="_blank" :href="props.src">在演练场中查看代码</a>
    <iframe :src="props.src" style="width: 100%; min-height: 400px; margin-top: 10px;"></iframe>
</template>