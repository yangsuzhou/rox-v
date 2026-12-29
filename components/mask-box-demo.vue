<template>
    <div style="display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-start">
        <div style="text-align: center">
            <MaskBox style="width: 200px; height: 140px">
                <template #back>
                    <div class="demo-back">底层内容</div>
                </template>
                <template #front>
                    <div class="demo-front">前层遮罩</div>
                </template>
            </MaskBox>
            <div style="margin-top: 8px; font-size: 12px; color: #888">基础用法</div>
        </div>

        <div style="text-align: center">
            <MaskBox style="width: 200px; height: 140px" bg="rgba(100, 108, 255, 0.4)" blur="4px">
                <template #back>
                    <div class="demo-back">底层内容</div>
                </template>
                <template #front>
                    <div class="demo-front">bg / blur</div>
                </template>
            </MaskBox>
            <div style="margin-top: 8px; font-size: 12px; color: #888">bg / blur</div>
        </div>

        <div style="text-align: center">
            <MaskBox style="width: 200px; height: 140px" :duration="300" bg="rgba(229, 72, 77, 0.35)">
                <template #back>
                    <div class="demo-back">底层内容</div>
                </template>
                <template #front>
                    <div class="demo-front">duration = 300ms</div>
                </template>
            </MaskBox>
            <div style="margin-top: 8px; font-size: 12px; color: #888">duration = 300ms</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { MaskBox } from "@a-drowned-fish/rox-v"
</script>

<style scoped>
.demo-back {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #eef0ff;
    color: #333;
    border-radius: 8px;
}
.demo-front {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    border-radius: 8px;
}
</style>
