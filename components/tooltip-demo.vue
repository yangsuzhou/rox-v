<template>
    <div style="display: flex; flex-wrap: wrap; gap: 60px; align-items: center; padding: 40px 20px">
        <div style="text-align: center">
            <Tooltip>
                <span class="demo-trigger">悬停查看提示</span>
                <template #tip>
                    <div class="demo-tip">这是一个提示内容</div>
                </template>
            </Tooltip>
            <div style="margin-top: 8px; font-size: 12px; color: #888">基础用法</div>
        </div>

        <div style="text-align: center">
            <Tooltip :y-offset="24" :x-offset="0">
                <span class="demo-trigger">更远的垂直间距</span>
                <template #tip>
                    <div class="demo-tip">yOffset = 24</div>
                </template>
            </Tooltip>
            <div style="margin-top: 8px; font-size: 12px; color: #888">yOffset</div>
        </div>

        <div style="text-align: center">
            <Tooltip :duration="800" :y-offset="16">
                <span class="demo-trigger">更慢的动画</span>
                <template #tip>
                    <div class="demo-tip">duration = 800ms</div>
                </template>
            </Tooltip>
            <div style="margin-top: 8px; font-size: 12px; color: #888">duration</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Tooltip } from "@a-drowned-fish/rox-v"
</script>

<style scoped>
.demo-trigger {
    display: inline-block;
    padding: 6px 16px;
    border: 1px solid #ddd;
    border-radius: 6px;
    cursor: pointer;
    color: #333;
}
.demo-tip {
    padding: 8px 12px;
    background: #1a171b;
    color: #fff;
    border-radius: 6px;
    white-space: nowrap;
    font-size: 13px;
}
</style>
