<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { VueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import { ElDialog, ElDrawer, ElMessageBox } from 'element-plus'

import GuideFlowEdge from './GuideFlowEdge.vue'
import GuideFlowGroup from './GuideFlowGroup.vue'
import GuideFlowNode from './GuideFlowNode.vue'
import { graphToFlow } from './guideFlowchartLayout.js'
import { markShotsInView } from './guideFlowShots.js'
import { renderMarkdown } from './guideFlowchartMarkdown.js'

import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
import '@vue-flow/controls/dist/style.css'
import '@vue-flow/minimap/dist/style.css'
import 'element-plus/es/components/dialog/style/css'
import 'element-plus/es/components/drawer/style/css'
import 'element-plus/es/components/message-box/style/css'

const props = defineProps({
  graph: {
    type: Object,
    required: true,
  },
})

const flow = computed(() => graphToFlow(props.graph))
let shownGroupError = ''

watch(
  () => (flow.value.errors || []).join('\n'),
  (text) => {
    if (!text || text === shownGroupError || typeof window === 'undefined') {
      return
    }
    shownGroupError = text
    ElMessageBox.alert(text, '分组数据有误', {
      type: 'error',
      customClass: 'guide-flow-group-error',
      confirmButtonText: '知道了',
    }).catch(() => {})
  },
  { immediate: true },
)
const isNarrow = ref(false)
const popupOpen = ref(false)
const popup = ref({
  kind: '',
  title: '',
  screenshot: '',
  extraImages: [],
  html: '',
})

const canvasRef = ref(null)

let mediaQuery
let resizeObserver
let shotFrame = 0
let flowViewport = null

const applyViewport = () => {
  isNarrow.value = mediaQuery?.matches ?? false
}

const applyVisibleShots = () => {
  const canvas = canvasRef.value
  if (!canvas || !flowViewport) {
    return
  }
  const rect = canvas.getBoundingClientRect()
  markShotsInView(flow.value.nodes, flowViewport, rect)
}

const scheduleVisibleShots = () => {
  if (shotFrame) {
    return
  }
  shotFrame = requestAnimationFrame(() => {
    shotFrame = 0
    applyVisibleShots()
  })
}

const onViewportChange = (next) => {
  flowViewport = next
  scheduleVisibleShots()
}

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 768px)')
  applyViewport()
  mediaQuery.addEventListener('change', applyViewport)
  resizeObserver = new ResizeObserver(() => scheduleVisibleShots())
  if (canvasRef.value) {
    resizeObserver.observe(canvasRef.value)
  }
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', applyViewport)
  resizeObserver?.disconnect()
  if (shotFrame) {
    cancelAnimationFrame(shotFrame)
  }
})

const openPopup = (next) => {
  popup.value = {
    kind: next.kind,
    title: next.title || '',
    screenshot: next.screenshot || '',
    extraImages: next.extraImages || [],
    html: renderMarkdown(next.detail),
  }
  popupOpen.value = true
}

const onNodeClick = ({ node }) => {
  const data = node?.data
  if (!data) {
    return
  }
  if (node.type === 'group' && !data.detail && !data.screenshot) {
    return
  }
  openPopup({
    kind: 'node',
    title: data.title,
    screenshot: data.screenshot,
    extraImages: data.extraImages,
    detail: data.detail,
  })
}

const onEdgeClick = ({ edge }) => {
  const data = edge?.data
  if (!data?.detail) {
    return
  }
  openPopup({
    kind: 'edge',
    title: data.label || '路径说明',
    detail: data.detail,
  })
}

const minimapNodeColor = () => {
  if (typeof document === 'undefined') {
    return '#646cff'
  }
  return getComputedStyle(document.documentElement).getPropertyValue('--vp-c-brand-1').trim() || '#646cff'
}

const defaultEdgeOptions = { type: 'smoothstep' }
const popupBind = computed(() => (
  isNarrow.value
    ? { direction: 'btt', size: '82%' }
    : { width: '640px' }
))
</script>

<template>
  <div class="guide-flowchart">
    <p class="guide-flowchart__hint">滚轮缩放 · 拖动画布 · 点击节点或有说明的连线查看详情</p>
    <div ref="canvasRef" class="guide-flowchart__canvas">
      <VueFlow
        :nodes="flow.nodes"
        :edges="flow.edges"
        :min-zoom="0.2"
        :max-zoom="2.5"
        :nodes-draggable="false"
        :nodes-connectable="false"
        :edges-updatable="false"
        :elements-selectable="true"
        :select-nodes-on-drag="false"
        :zoom-on-scroll="true"
        :pan-on-scroll="false"
        :prevent-scrolling="true"
        :fit-view-on-init="true"
        :default-edge-options="defaultEdgeOptions"
        @viewport-change="onViewportChange"
        @node-click="onNodeClick"
        @edge-click="onEdgeClick"
      >
        <template #edge-smoothstep="edgeProps">
          <GuideFlowEdge v-bind="edgeProps" />
        </template>
        <template #node-screenshot="nodeProps">
          <GuideFlowNode v-bind="nodeProps" />
        </template>
        <template #node-group="nodeProps">
          <GuideFlowGroup v-bind="nodeProps" />
        </template>
        <Background pattern-color="var(--vp-c-divider)" gap="18" />
        <Controls :show-interactive="false" />
        <MiniMap pannable zoomable :node-color="minimapNodeColor" />
      </VueFlow>
    </div>

    <component
      :is="isNarrow ? ElDrawer : ElDialog"
      v-model="popupOpen"
      :title="popup.title"
      v-bind="popupBind"
      append-to-body
      destroy-on-close
    >
      <div class="guide-flowchart__popup">
        <img
          v-if="popup.screenshot"
          class="guide-flowchart__popup-hero"
          :src="popup.screenshot"
          :alt="popup.title"
        >
        <div
          v-if="popup.html"
          class="guide-flowchart__popup-md"
          v-html="popup.html"
        ></div>
        <div v-if="popup.extraImages.length" class="guide-flowchart__popup-extras">
          <img
            v-for="url in popup.extraImages"
            :key="url"
            :src="url"
            alt=""
          >
        </div>
      </div>
    </component>
  </div>
</template>

<style>
.guide-flowchart-page .VPDoc .content-container,
.guide-flowchart-page .VPDoc .content {
  max-width: 100%;
}

.guide-flowchart {
  --vf-node-bg: transparent;
  --vf-node-color: var(--vp-c-text-1);
  --vf-connection-path: var(--vp-c-brand-1);
}

.guide-flowchart__hint {
  margin: 0 0 12px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.guide-flowchart__canvas {
  width: 100%;
  height: calc(100vh - var(--vp-nav-height, 64px) - 180px);
  min-height: 480px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.guide-flowchart__canvas .vue-flow {
  width: 100%;
  height: 100%;
}

.guide-flowchart__canvas .vue-flow__node-screenshot,
.guide-flowchart__canvas .vue-flow__node-group {
  padding: 0;
  border: none;
  background: transparent;
  box-shadow: none;
  text-align: left;
}

.guide-flowchart__canvas .vue-flow__node-screenshot {
  width: 240px;
}

.guide-flowchart__canvas .vue-flow__node-group {
  cursor: default;
}

.guide-flowchart__canvas .vue-flow__edge-path {
  stroke: var(--vp-c-brand-1);
  stroke-width: 2;
}

.guide-flowchart__canvas .vue-flow__edge.is-clickable {
  cursor: pointer;
}

.guide-flowchart__canvas .vue-flow__edge-text {
  fill: var(--vp-c-text-1);
  font-size: 12px;
}

.guide-flowchart__canvas .vue-flow__edge-textbg {
  fill: var(--vp-c-bg);
}

.guide-flowchart__canvas .vue-flow__minimap {
  background: var(--vp-c-bg);
}

.guide-flowchart__canvas .vue-flow__controls {
  box-shadow: none;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  overflow: hidden;
}

.guide-flowchart__canvas .vue-flow__controls-button {
  background: var(--vp-c-bg);
  border-bottom-color: var(--vp-c-divider);
  fill: var(--vp-c-text-1);
}

.guide-flowchart__popup-hero,
.guide-flowchart__popup-extras img {
  display: block;
  width: 100%;
  border-radius: 6px;
}

.guide-flowchart__popup-md {
  margin-top: 12px;
  color: var(--vp-c-text-1);
  font-size: 15px;
  line-height: 1.7;
}

.guide-flowchart__popup-md :first-child {
  margin-top: 0;
}

.guide-flowchart__popup-md a {
  color: var(--vp-c-brand-1);
}

.guide-flowchart__popup-extras {
  display: grid;
  gap: 10px;
  margin-top: 12px;
}

.guide-flow-group-error .el-message-box__message {
  white-space: pre-line;
}
</style>
