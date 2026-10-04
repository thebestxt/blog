---
aside: false
outline: false
pageClass: guide-flowchart-page
---

<script setup>
import { defineAsyncComponent } from 'vue'
import graph from './data/graph.js'

const GuideFlowchart = defineAsyncComponent(() =>
  import('../../../components/GuideFlowchart.vue')
)
</script>

# 流程攻略

<ClientOnly>
  <GuideFlowchart :graph="graph" />
</ClientOnly>

<style>
.guide-flowchart-page .VPDoc .content-container,
.guide-flowchart-page .VPDoc .content {
  max-width: 100%;
}
</style>
