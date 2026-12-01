<template>
    <div class="circle-plus-group-demo">
        <section v-for="item in list" :key="item.code" class="circle-plus-card" @click="onEnter(item)">
            <header class="circle-plus-card__header">
                <span class="circle-plus-card__title">{{ item.title }}</span>
                <section class="circle-plus-card__action">
                    <CirclePlus :size="48" color="#646cff" :stroke-width="3" :duration="400" />
                </section>
            </header>
            <main class="circle-plus-card__body">{{ item.desc }}</main>
        </section>
    </div>
</template>

<script setup lang="ts">
import { CirclePlus } from "@a-drowned-fish/rox-v"

const list = [
    { code: "SPU001", title: "商品一", desc: "hover 卡片时加号淡入并旋转" },
    { code: "SPU002", title: "商品二", desc: "悬停效果由外层卡片驱动" },
    { code: "SPU003", title: "商品三", desc: "移出卡片后自动还原" },
]

function onEnter(item: { code: string; title: string; desc: string }) {
    console.log("enter detail", item.code)
}
</script>

<style scoped>
.circle-plus-group-demo {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
}

.circle-plus-card {
    width: 220px;
    padding: 16px;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    background: #f8f9fb;
    cursor: pointer;
}

.circle-plus-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.circle-plus-card__title {
    font-size: 14px;
    font-weight: 600;
}

.circle-plus-card__body {
    margin-top: 12px;
    font-size: 12px;
    color: #888;
}

.circle-plus-card__action {
    transition:
        opacity 0.3s,
        transform 0.3s;
    will-change: opacity, transform;
}

.circle-plus-card:not(:hover) .circle-plus-card__action {
    opacity: 0;
}

.circle-plus-card:hover .circle-plus-card__action {
    opacity: 1;
    transform: rotate(180deg);
}
</style>
