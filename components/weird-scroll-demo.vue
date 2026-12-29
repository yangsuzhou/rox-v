<template>
    <div style="display: flex; flex-direction: column; gap: 32px">
        <div>
            <WeirdScroll :items="list" :gap="12" :x-pad="20" :boundary="0.2" @change="onChange">
                <template #item="{ item }">
                    <div class="demo-card">{{ item }}</div>
                </template>
                <template #pos="{ index }">
                    <div class="demo-pos">当前索引：{{ index }}</div>
                </template>
            </WeirdScroll>
            <div style="margin-top: 8px; font-size: 12px; color: #888">拖拽翻页，松手超过 boundary 阈值切换</div>
        </div>

        <div>
            <WeirdScroll :items="list" :gap="8" :x-pad="40" :boundary="0.4" @change="onChange2">
                <template #item="{ item }">
                    <div class="demo-card small">{{ item }}</div>
                </template>
            </WeirdScroll>
            <div style="margin-top: 8px; font-size: 12px; color: #888">xPad = 40 / boundary = 0.4</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { WeirdScroll } from "@a-drowned-fish/rox-v"

const list = ref(["Item 1", "Item 2", "Item 3", "Item 4", "Item 5", "Item 6"])
const lastIndex = ref(0)

function onChange(index: number) {
    lastIndex.value = index
}
function onChange2(index: number) {
    console.log("change:", index)
}
</script>

<style scoped>
.demo-card {
    width: 220px;
    height: 130px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #eef0ff, #dde1ff);
    color: #333;
    border-radius: 10px;
    font-size: 16px;
    flex: 0 0 auto;
}
.demo-card.small {
    width: 160px;
    height: 100px;
}
.demo-pos {
    margin-top: 8px;
    font-size: 12px;
    color: #888;
}
</style>
