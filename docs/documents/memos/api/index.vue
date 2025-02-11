<!-- <script src="https://image-space.thebestxt.cc/website/js/redoc.standalone.js"></script> -->
<script setup>
import { ref } from 'vue'
import { RedocContainer } from "@oognuyh/redoc-vue3"

const redocOptions = ref({
    hideDownloadButton: false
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
