<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

// 🌟 定义外部传参
const props = defineProps({
  // 需要打印的完整文本
  text: {
    type: String,
    default: '',
  },
  // 打印每个字的延迟时间（毫秒）
  speed: {
    type: Number,
    default: 150
  },
  // 打印完成后，是否显示持续闪烁的光标
  showCursor: {
    type: Boolean,
    default: true
  }
})

// 🌟 定义对外的事件通知（比如打字结束了可以触发某些动效）
const emit = defineEmits(['finish'])

const displayText = ref('') // 当前页面显示的文本
let timer = null
let currentIndex = 0

// 🌟 核心打字逻辑
const startTyping = () => {
  // 清理可能存在的旧定时器，重置状态
  if (timer) clearInterval(timer)
  displayText.value = ''
  currentIndex = 0

  timer = setInterval(() => {
    if (currentIndex < props.text.length) {
      // 挨个字符追加
      displayText.value += props.text.charAt(currentIndex)
      currentIndex++
    } else {
      // 文本打印完毕
      clearInterval(timer)
      emit('finish') // 抛出结束事件
    }
  }, props.speed)
}

// 监听文本变化，如果外部文案变了，自动重新打字
watch(() => props.text, () => {
  startTyping()
}, { immediate: true })

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <span class="typewriter-container">
    <span class="typewriter-text">{{ displayText }}</span>
    <span 
      if="showCursor" 
      class="typewriter-cursor"
    >|</span>
  </span>
</template>

<style lang="scss">
.typewriter-container {
  display: inline-flex;
  align-items: center;
  font-family: monospace; /* 等宽字体打字机效果最佳 */
}

.typewriter-text {
  word-break: break-all;
  white-space: pre-wrap;
}

/* 🌟 光标闪烁动画 */
.typewriter-cursor {
  display: inline-block;
  margin-left: 2px;
  font-weight: bold;
  color: currentColor; /* 颜色随文字颜色自动变化 */
  animation: blink 0.8s infinite steps(2, start);
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
</style>