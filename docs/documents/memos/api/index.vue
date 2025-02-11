<!-- <script src="https://image-space.thebestxt.cc/website/js/redoc.standalone.js"></script> -->
<script setup>
import { ref, onMounted } from 'vue'
let RedocContainer = null 

// import {  } from "@oognuyh/redoc-vue3"

const redocOptions = ref({
    hideDownloadButton: false
})

onMounted(() => {
    import('@oognuyh/redoc-vue3').then((module) => {
        RedocContainer = module.RedocContainer
    })
})
</script>
<template>
    <!-- https://image-space.thebestxt.cc/website/js/apiv1activity_serviceproto.yaml -->
    <RedocContainer
        class="memo-api-redoc-container"
        :spec-or-spec-url="'/memos/apiv1activity_serviceproto.yaml'"
        :options="redocOptions"
    />
</template>
