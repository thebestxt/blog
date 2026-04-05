<script setup>
import { ElIcon } from 'element-plus'
import { computed } from 'vue'
import { 
  // ... 之前的图标导入 ...
  VideoPlay, Box, Lock, Coin, Monitor, Link, Setting, 
  Document, Share, Cpu, Connection, QuestionFilled, 
  ArrowRight, Download, Cloudy, Check, Operation,
  Folder, PriceTag, Filter, Search, Files, Odometer, DataAnalysis,
  Tools, Finished, Promotion, Compass, ChatDotRound,
  // --- 本次管理员章节新增 ---
  User, // 对应 Users
  Key   // 对应 Tokens
} from '@element-plus/icons-vue'

const props = defineProps({
    title: { type: String, default: '标题' },
    href: { type: String, default: '#' },
    icon: { type: String, default: 'Document' },
})

const iconComponents = {
  // 管理员类
  Settings: Setting,    // 实例设置使用标准齿轮
  Users: User,          // 用户管理
  Key: Key,             // 访问令牌

  // 之前的全量映射（保持兼容）
  VideoPlay, Box, Container: Box, Lock, Shield: Lock, Download, 
  Cloud: Cloudy, Operation, Document, FileText: Document, Folder, 
  HardDrive: Folder, PriceTag, Tag: PriceTag, Filter, Search, Share, 
  Network: DataAnalysis, Database: Coin, Monitor, Terminal: Monitor, 
  Connection, Extension: Connection, QuestionFilled, 
  HelpCircle: QuestionFilled, Tools, Finished, Code: Cpu, 
  Github: Promotion, Activity: Odometer, Rss: Compass, 
  MessageCircle: ChatDotRound
}

const currentIcon = computed(() => iconComponents[props.icon] || Document)
</script>

<template>
    <a :href="href" class="memo-docs-card-container">
        <div class="card-icon">
            <ElIcon :size="24">
                <component :is="currentIcon" />
            </ElIcon>
        </div>
        <div class="card-content">
            <h3 class="card-title">{{ title }}</h3>
            <div class="card-desc">
                <slot></slot>
            </div>
        </div>
        <div class="card-arrow">
            <ElIcon><ArrowRight /></ElIcon>
        </div>
    </a>
</template>

<style scoped>
.memo-docs-card-container {
    display: flex;
    align-items: flex-start; /* 改为 flex-start，让图标对齐顶部，而不是居中 */
    padding: 24px;
    margin: 8px 0;
    text-decoration: none;
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
    position: relative;
}

.memo-docs-card-container:hover {
    border-color: #0d7eef;
    transform: translateY(-2px);
    box-shadow: 0 12px 30px -10px rgba(13, 126, 239, 0.15);
}

.card-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f0f7ff;
    color: #0d7eef; /* 设置图标颜色 */
    border-radius: 10px;
    margin-right: 20px;
    flex-shrink: 0;
    transition: all 0.3s;
    margin-top: 2px;
}

.memo-docs-card-container:hover .card-icon {
    background-color: #0d7eef;
    color: #ffffff; /* 悬浮时图标反白，这是很高级的交互细节 */
}

.card-content {
    flex-grow: 1;
    min-width: 0;
    padding: 2px 0; /* 增加一点上下间距，防止文字贴着标题 */
}

.card-title {
    margin: 0 0 8px 0; /* 稍微加大标题和描述的间距 */
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
    line-height: 1.4;
}

.card-desc {
    margin: 0;
    font-size: 14px;
    color: #6b7280;
    line-height: 1.6;
    display: block;           /* 由 flex 变回 block */
    -webkit-line-clamp: unsets; /* 清除行数限制 */
    -webkit-box-orient: unsets;
    overflow: visible;        /* 确保内容全部可见 */
    word-break: break-word;   /* 防止长英文单词撑破布局 */
}

.card-arrow {
    margin-left: 12px;
    color: #d1d5db;
    transition: all 0.3s;
    opacity: 0;
    transform: translateX(-5px);
}

.memo-docs-card-container:hover .card-arrow {
    opacity: 1;
    transform: translateX(0);
    color: #0d7eef;
}
</style>