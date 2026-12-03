<template>
    <section
        style="
            position: relative;
            border: 2px solid red;
            height: 60px;
            width: 100%;
            display: flex;
            align-items: center;
            padding: 0 120px;
            gap: 40px;
            background-color: transparent;
            color: currentColor;
        "
    >
        <div>Nav</div>

        <Triggerdown
            v-model="ttdVisible"
            style="position: static; height: 100%"
            class="ttd-box"
            trigger="click"
            :mask="{ top: '60px', right: '120px', left: '120px', zIndex: -1 }"
        >
            <div class="ttd">Triggerdown</div>

            <template #mask>
                <div style="background-color: rgba(0, 0, 0, 0.5); backdrop-filter: blur(4px)"></div>
            </template>
            <template #content>
                <ul style="white-space: nowrap; background-color: gold; padding: 5px 10px; display: flex; flex-direction: column; gap: 5px">
                    <li class="lang-item" @click="ttdVisible = false">汉语</li>
                    <li class="lang-item">英语</li>
                    <li class="lang-item">俄语</li>
                    <li class="lang-item">阿拉伯语</li>
                </ul>
            </template>
        </Triggerdown>

        <Triggerdown v-model="ttdVisible2" style="position: static; height: 100%" trigger="hover" :content-position="{ left: 'initial', right: 'initial' }">
            <div>Toggle</div>

            <template #content>
                <ul style="white-space: nowrap; background-color: gold; padding: 5px 10px; display: flex; flex-direction: column; gap: 5px">
                    <li class="lang-item" @click="ttdVisible2 = false">汉语</li>
                    <li class="lang-item">英语</li>
                    <li class="lang-item">俄语</li>
                    <li class="lang-item">阿拉伯语</li>
                </ul>
            </template>
        </Triggerdown>
    </section>
</template>

<script setup lang="ts">
import { Triggerdown } from "@a-drowned-fish/rox-v"
import { ref } from "vue"

const ttdVisible = ref(false)

const ttdVisible2 = ref(false)
</script>

<style scoped>
.lang-item {
    background-color: blue;
    color: white;
    cursor: pointer;
}

.ttd-box:hover .ttd {
    border-bottom: 1px solid blue;
}

.ttd {
    cursor: pointer;
    padding: 2px 0;
}
</style>
