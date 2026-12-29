<template>
    <div style="display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-start">
        <div style="text-align: center">
            <button @click="count++">切换内容</button>
            <div
                style="
                    margin-top: 12px;
                    width: 160px;
                    height: 80px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #eef0ff;
                    border-radius: 8px;
                    overflow: hidden;
                "
            >
                <SlideToggle :change-by="count">内容 {{ count }}</SlideToggle>
            </div>
            <div style="margin-top: 8px; font-size: 12px; color: #888">vertical（默认）</div>
        </div>

        <div style="text-align: center">
            <button @click="countH++">切换内容</button>
            <div
                style="
                    margin-top: 12px;
                    width: 160px;
                    height: 80px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #eef0ff;
                    border-radius: 8px;
                    overflow: hidden;
                "
            >
                <SlideToggle :change-by="countH" direction="horizontal" offset="60px">内容 {{ countH }}</SlideToggle>
            </div>
            <div style="margin-top: 8px; font-size: 12px; color: #888">horizontal / offset</div>
        </div>

        <div style="text-align: center">
            <button @click="countSlow++">切换内容</button>
            <div
                style="
                    margin-top: 12px;
                    width: 160px;
                    height: 80px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #eef0ff;
                    border-radius: 8px;
                    overflow: hidden;
                "
            >
                <SlideToggle :change-by="countSlow" :duration="500" :delay="200">内容 {{ countSlow }}</SlideToggle>
            </div>
            <div style="margin-top: 8px; font-size: 12px; color: #888">duration / delay</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SlideToggle } from "@a-drowned-fish/rox-v"

const count = ref(0)
const countH = ref(0)
const countSlow = ref(0)
</script>
