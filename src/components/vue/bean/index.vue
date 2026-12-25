<script setup>
import { computed, nextTick, ref } from 'vue'

import { BEAN_CATEGORIES } from '../../../data/bean/categories'
import { getAllBeanItems } from '../../../data/bean'

const allItems = getAllBeanItems()
const tabs = [
    { key: 'all', label: '全部' },
    ...BEAN_CATEGORIES.map(({ key, label }) => ({ key, label })),
]

const activeCategory = ref('all')
const selected = ref(null)
const dialogEl = ref(null)

const filteredItems = computed(() =>
    activeCategory.value === 'all'
        ? allItems
        : allItems.filter((item) => item.category === activeCategory.value),
)

const counts = computed(() => {
    const result = { all: allItems.length }
    for (const category of BEAN_CATEGORIES) {
        result[category.key] = allItems.filter((item) => item.category === category.key).length
    }
    return result
})

const companyText = (item) => {
    const company = item.work?.company
    if (!company?.length) return ''
    const label = item.work.companyLabel ? `${item.work.companyLabel}：` : ''
    return `${label}${company.join(' / ')}`
}

const dateText = (value) => {
    if (Array.isArray(value)) {
        const [start, end] = value
        if (start && end) return `${start} 至 ${end}`
        return start || end || ''
    }
    return value || ''
}

const hasDate = (item) => Boolean(dateText(item.date))

const pendingText = (item) => {
    if (item.done) return '已完成，不自动抓取'
    return item.sourceLabel === '手动' ? '作品信息待填写' : '作品信息待抓取'
}
const pendingLine = (item) => [pendingText(item), item.dataId].filter(Boolean).join(' · ')
const sourceLinkText = (item) =>
    item.sourceLabel === '手动' || item.sourceLabel === '待解析'
        ? '查看相关链接 ↗'
        : `在 ${item.sourceLabel} 查看 ↗`
const titleOf = (item) => item.title || item.work?.title || pendingText(item)

let previousBodyOverflow = ''

const resetDetail = () => {
    selected.value = null
    document.body.style.overflow = previousBodyOverflow
}

const openDetail = async (item) => {
    selected.value = item
    await nextTick()
    const dialog = dialogEl.value
    if (!dialog || dialog.open) return
    previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
}

const closeDetail = () => {
    dialogEl.value?.close()
    resetDetail()
}

const onCancel = (event) => {
    event.preventDefault()
    closeDetail()
}

const onDialogClose = () => {
    resetDetail()
}
</script>

<template>
    <section class="bean">
        <div class="bean-tabs" role="tablist" aria-label="Bean 分类">
            <button
                v-for="tab in tabs"
                :key="tab.key"
                class="bean-tab"
                :class="{ 'is-active': activeCategory === tab.key }"
                type="button"
                role="tab"
                :aria-selected="activeCategory === tab.key"
                aria-controls="bean-list"
                @click="activeCategory = tab.key"
            >
                {{ tab.label }}
                <span class="bean-tab__count">{{ counts[tab.key] }}</span>
            </button>
        </div>

        <div id="bean-list" class="bean-list" role="tabpanel">
            <p v-if="allItems.length === 0" class="bean-empty">还没有作品记录。</p>
            <p v-else-if="filteredItems.length === 0" class="bean-empty">
                这个分类还没有记录。
            </p>

            <article
                v-for="(item, index) in filteredItems"
                :key="`${item.category}-${index}`"
                class="bean-card"
            >
                <div class="bean-card__cover">
                    <img
                        v-if="item.work?.image"
                        :src="item.work.image"
                        :alt="titleOf(item)"
                        loading="lazy"
                        decoding="async"
                    />
                    <div v-else class="bean-cover-placeholder" aria-hidden="true">
                        {{ item.categoryLabel.slice(0, 1) }}
                    </div>
                </div>

                <div class="bean-card__main">
                    <div class="bean-card__header">
                        <h3 class="bean-card__title">{{ titleOf(item) }}</h3>
                    </div>

                    <p class="bean-card__meta">
                        <span class="bean-chip">{{ item.categoryLabel }}</span>
                        <span v-if="item.work?.year">{{ item.work.year }}</span>
                        <span v-if="item.work?.company?.length">{{ companyText(item) }}</span>
                    </p>

                    <div v-if="item.work?.info?.length" class="bean-info">
                        <span
                            v-for="info in item.work.info"
                            :key="info.label"
                            class="bean-info__item"
                        >
                            <span class="bean-info__label">{{ info.label }}</span>{{ info.value }}
                        </span>
                    </div>
                    <p v-else-if="!item.work" class="bean-pending">
                        {{ pendingLine(item) }}
                    </p>

                    <div class="bean-mine">
                        <div class="bean-mine__row">
                            <span v-if="hasDate(item)" class="bean-date">
                                {{ item.dateLabel }} {{ dateText(item.date) }}
                            </span>
                            <span v-else class="bean-muted">未记录时间</span>
                            <span v-if="item.note" class="bean-note">
                                <span class="bean-label">备注</span>{{ item.note }}
                            </span>
                        </div>

                        <div class="bean-mine__row">
                            <span class="bean-label">我的打分</span>
                            <span
                                v-if="item.rating !== undefined"
                                class="bean-score"
                                :aria-label="`我的打分 ${item.rating} / 10`"
                            >
                                <span class="bean-score__value">
                                    {{ item.rating }}<small>/10</small>
                                </span>
                                <span class="bean-score__bar" aria-hidden="true">
                                    <span
                                        :style="{
                                            width: `${Math.max(0, Math.min(100, Number(item.rating) * 10))}%`,
                                        }"
                                    ></span>
                                </span>
                            </span>
                            <span v-else class="bean-muted">未打分</span>
                        </div>

                        <p v-if="item.review" class="bean-review">{{ item.review }}</p>
                        <p v-else class="bean-muted">还没写评论。</p>
                    </div>
                </div>

                <button
                    class="bean-card__open"
                    type="button"
                    aria-haspopup="dialog"
                    :aria-label="`查看 ${titleOf(item)} 详情`"
                    @click="openDetail(item)"
                ></button>
            </article>
        </div>

        <dialog
            ref="dialogEl"
            class="bean-dialog"
            aria-labelledby="bean-dialog-title"
            aria-modal="true"
            @click.self="closeDetail"
            @cancel="onCancel"
            @close="onDialogClose"
        >
            <template v-if="selected">
                <button
                    class="bean-dialog__close"
                    type="button"
                    aria-label="关闭详情"
                    autofocus
                    @click="closeDetail"
                >
                    ×
                </button>

                <div class="bean-dialog__panel">
                    <div class="bean-dialog__cover">
                        <img
                            v-if="selected.work?.image"
                            :src="selected.work.image"
                            :alt="titleOf(selected)"
                        />
                        <div v-else class="bean-cover-placeholder" aria-hidden="true">
                            {{ selected.categoryLabel.slice(0, 1) }}
                        </div>
                    </div>

                    <div class="bean-dialog__content">
                        <p class="bean-dialog__eyebrow">
                            {{ selected.categoryLabel }} · {{ selected.sourceLabel }}
                        </p>
                        <h2 id="bean-dialog-title" class="bean-dialog__title">
                            {{ titleOf(selected) }}
                        </h2>

                        <p
                            v-if="selected.work?.year || selected.work?.company?.length"
                            class="bean-dialog__meta"
                        >
                            <span v-if="selected.work?.year">{{ selected.work.year }}</span>
                            <span v-if="selected.work?.company?.length">
                                {{ companyText(selected) }}
                            </span>
                        </p>
                        <p
                            v-if="selected.work?.originalTitle && selected.work.originalTitle !== titleOf(selected)"
                            class="bean-dialog__original"
                        >
                            原名：{{ selected.work.originalTitle }}
                        </p>

                        <div v-if="selected.work?.info?.length" class="bean-info bean-info--dialog">
                            <span
                                v-for="info in selected.work.info"
                                :key="info.label"
                                class="bean-info__item"
                            >
                                <span class="bean-info__label">{{ info.label }}</span>{{ info.value }}
                            </span>
                        </div>
                        <p v-else-if="!selected.work" class="bean-pending">
                            {{ pendingLine(selected) }}
                        </p>

                        <div v-if="selected.work?.overview" class="bean-dialog__section">
                            <h3 class="bean-dialog__section-title">作品简介</h3>
                            <p class="bean-overview">{{ selected.work.overview }}</p>
                        </div>

                        <div class="bean-dialog__section bean-mine bean-mine--dialog">
                            <h3 class="bean-dialog__section-title">我的记录</h3>
                            <div class="bean-mine__row">
                                <span v-if="hasDate(selected)" class="bean-date">
                                    {{ selected.dateLabel }} {{ dateText(selected.date) }}
                                </span>
                                <span v-else class="bean-muted">未记录时间</span>
                                <span v-if="selected.note" class="bean-note">
                                    <span class="bean-label">备注</span>{{ selected.note }}
                                </span>
                            </div>
                            <div class="bean-mine__row">
                                <span class="bean-label">我的打分</span>
                                <span
                                    v-if="selected.rating !== undefined"
                                    class="bean-score"
                                    :aria-label="`我的打分 ${selected.rating} / 10`"
                                >
                                    <span class="bean-score__value">
                                        {{ selected.rating }}<small>/10</small>
                                    </span>
                                    <span class="bean-score__bar" aria-hidden="true">
                                        <span
                                            :style="{
                                                width: `${Math.max(0, Math.min(100, Number(selected.rating) * 10))}%`,
                                            }"
                                        ></span>
                                    </span>
                                </span>
                                <span v-else class="bean-muted">未打分</span>
                            </div>
                            <p v-if="selected.review" class="bean-review">{{ selected.review }}</p>
                            <p v-else class="bean-muted">还没写评论。</p>
                        </div>

                        <div class="bean-dialog__footer">
                            <a
                                v-if="selected.work?.sourceUrl"
                                :href="selected.work.sourceUrl"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {{ sourceLinkText(selected) }}
                            </a>
                            <span v-if="selected.dataId" class="bean-source-id">{{ selected.dataId }}</span>
                        </div>
                    </div>
                </div>
            </template>
        </dialog>
    </section>
</template>

<style scoped>
.bean {
    padding-top: 0.5rem;
}

.bean-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    padding: 1rem 0 0.75rem;
    border-bottom: 1px solid var(--border);
}

.bean-tab {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.28rem 0.7rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--bg-subtle);
    color: var(--text-soft);
    font: inherit;
    font-size: 0.82rem;
    line-height: 1.5;
    cursor: pointer;
    transition:
        color 0.15s ease,
        border-color 0.15s ease,
        background-color 0.15s ease;
}

.bean-tab:hover {
    border-color: var(--border-strong);
    color: var(--text);
}

.bean-tab.is-active {
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--accent);
}

.bean-tab__count {
    font-size: 0.7rem;
    font-variant-numeric: tabular-nums;
    opacity: 0.72;
}

.bean-list {
    margin-top: 0.25rem;
}

.bean-card {
    position: relative;
    display: grid;
    grid-template-columns: 7.5rem minmax(0, 1fr);
    gap: 1.25rem;
    padding: 1.35rem 0;
    border-bottom: 1px solid var(--border);
}

.bean-card:last-child {
    border-bottom: 0;
}

.bean-card__cover,
.bean-dialog__cover {
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--bg-subtle);
}

.bean-card__cover {
    width: 7.5rem;
    aspect-ratio: 2 / 3;
}

.bean-card__cover img,
.bean-dialog__cover img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.bean-cover-placeholder {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    min-height: 4rem;
    color: var(--text-muted);
    font-size: 1.8rem;
    font-weight: 650;
    background:
        linear-gradient(145deg, var(--bg-subtle), var(--bg-inset));
}

.bean-card__main {
    min-width: 0;
}

.bean-card__title {
    margin: 0;
    font-size: 1.08rem;
    font-weight: 650;
    line-height: 1.45;
    letter-spacing: -0.01em;
    transition: color 0.15s ease;
}

.bean-card:hover .bean-card__title {
    color: var(--accent);
}

.bean-card__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.2rem 0.6rem;
    margin: 0.35rem 0 0;
    color: var(--text-muted);
    font-size: 0.82rem;
}

.bean-chip {
    padding: 0.02rem 0.45rem;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent);
    font-size: 0.72rem;
}

.bean-info {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 0.85rem;
    margin-top: 0.55rem;
    color: var(--text-soft);
    font-size: 0.84rem;
    line-height: 1.6;
}

.bean-info__item {
    display: inline-flex;
    align-items: baseline;
    gap: 0.25rem;
    min-width: 0;
}

.bean-info__label {
    color: var(--text-muted);
    font-size: 0.75rem;
    white-space: nowrap;
}

.bean-pending {
    margin: 0.55rem 0 0;
    padding: 0.45rem 0.6rem;
    border: 1px dashed var(--border-strong);
    border-radius: 6px;
    background: var(--bg-inset);
    color: var(--text-muted);
    font-size: 0.82rem;
}

.bean-mine {
    margin-top: 0.65rem;
    padding-top: 0.65rem;
    border-top: 1px dashed var(--border);
}

.bean-mine--dialog {
    border-top: 1px solid var(--border);
}

.bean-mine__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.2rem 0.9rem;
    color: var(--text-soft);
    font-size: 0.84rem;
}

.bean-date {
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-variant-numeric: tabular-nums;
}

.bean-label {
    margin-right: 0.3rem;
    color: var(--text-muted);
    font-size: 0.72rem;
}

.bean-score {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
}

.bean-score__value {
    color: var(--text);
    font-weight: 650;
    font-variant-numeric: tabular-nums;
    line-height: 1.2;
}

.bean-score__value small {
    margin-left: 0.08rem;
    color: var(--text-muted);
    font-size: 0.68rem;
    font-weight: 400;
}

.bean-score__bar {
    display: inline-block;
    width: 4.8rem;
    height: 0.28rem;
    overflow: hidden;
    border-radius: 999px;
    background: var(--border);
}

.bean-score__bar > span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--accent);
}

.bean-review,
.bean-overview {
    white-space: pre-line;
    color: var(--text-soft);
    line-height: 1.75;
}

.bean-review {
    margin: 0.45rem 0 0;
    font-size: 0.9rem;
}

.bean-muted {
    color: var(--text-muted);
    font-size: 0.82rem;
}

.bean-empty {
    padding: 3rem 0;
    color: var(--text-muted);
}

.bean-card__open {
    position: absolute;
    inset: 0;
    z-index: 1;
    padding: 0;
    border: 0;
    border-radius: 6px;
    background: transparent;
    cursor: pointer;
}

.bean-card__open:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
}

/* 详情弹窗 */

.bean-dialog {
    position: fixed;
    inset: 0;
    width: min(58rem, calc(100vw - 2rem));
    max-height: min(90vh, 52rem);
    margin: auto;
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 16px;
    background: var(--bg);
    color: var(--text);
    box-shadow: 0 28px 90px rgb(8 12 20 / 35%);
}

.bean-dialog::backdrop {
    background: rgb(8 12 20 / 55%);
    backdrop-filter: blur(2px);
}

.bean-dialog__panel {
    display: grid;
    grid-template-columns: 14rem minmax(0, 1fr);
    gap: 1.5rem;
    max-height: min(90vh, 52rem);
    padding: 1.5rem;
    overflow: auto;
}

.bean-dialog__cover {
    width: 100%;
    aspect-ratio: 2 / 3;
    align-self: start;
    position: sticky;
    top: 0;
}

.bean-dialog__close {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    z-index: 3;
    display: grid;
    place-items: center;
    width: 2rem;
    height: 2rem;
    padding: 0;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--bg);
    color: var(--text-soft);
    font: inherit;
    font-size: 1.25rem;
    line-height: 1;
    cursor: pointer;
    transition:
        color 0.15s ease,
        border-color 0.15s ease;
}

.bean-dialog__close:hover {
    border-color: var(--accent);
    color: var(--accent);
}

.bean-dialog__close:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
}

.bean-dialog__content {
    min-width: 0;
}

.bean-dialog__eyebrow {
    margin: 0;
    color: var(--text-muted);
    font-size: 0.74rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.bean-dialog__title {
    margin: 0.3rem 2.5rem 0 0;
    font-size: 1.45rem;
    line-height: 1.4;
    letter-spacing: -0.015em;
}

.bean-dialog__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 0.8rem;
    margin: 0.55rem 0 0;
    color: var(--text-muted);
    font-size: 0.86rem;
}

.bean-dialog__original {
    margin: 0.35rem 0 0;
    color: var(--text-muted);
    font-size: 0.78rem;
}

.bean-info--dialog {
    margin-top: 0.8rem;
}

.bean-dialog__section {
    margin-top: 1.1rem;
}

.bean-dialog__section-title {
    margin: 0 0 0.45rem;
    color: var(--text);
    font-size: 0.82rem;
    font-weight: 650;
    letter-spacing: 0.08em;
}

.bean-overview {
    margin: 0;
    font-size: 0.88rem;
}

.bean-dialog__footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 0.9rem;
    margin-top: 1.1rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--border);
    color: var(--text-muted);
    font-size: 0.78rem;
}

.bean-dialog__footer a {
    color: var(--accent);
}

.bean-dialog__footer a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
}

.bean-source-id {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    word-break: break-all;
}

@media (max-width: 640px) {
    .bean-card {
        grid-template-columns: 5.5rem minmax(0, 1fr);
        gap: 0.85rem;
        padding: 1.1rem 0;
    }

    .bean-card__cover {
        width: 5.5rem;
    }

    .bean-card__title {
        font-size: 1rem;
    }

    .bean-dialog__panel {
        display: block;
        padding: 1.1rem;
    }

    .bean-dialog__cover {
        position: static;
        width: 9.5rem;
        margin: 0 auto 1rem;
    }

    .bean-dialog__title {
        font-size: 1.25rem;
    }
}
</style>
