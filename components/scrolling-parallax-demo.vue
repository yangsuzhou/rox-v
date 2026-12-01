<template>
    <ScrollingParallax height="calc(100vh + 500px)" word-mt="160px" :stop-y-ratio="0.2" :stop-fade-ratio="0.75">
        <div class="parallax-bg">
            <p>背景插槽内容（随页面滚动固定在后方）</p>
        </div>
        <template #word>
            <div class="parallax-word">Scroll Me</div>
        </template>
    </ScrollingParallax>
</template>

<script setup lang="ts">
import { ScrollingParallax } from "@a-drowned-fish/rox-v"
</script>

<style scoped>
.parallax-bg {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    background: linear-gradient(180deg, #646cff, #42b883);
    color: #fff;
    font-size: 14px;
}

.parallax-word {
    color: #fff;
    font-size: 48px;
    font-weight: 700;
    background: #646cff;
    padding: 8px 24px;
    border-radius: 999px;
}
</style>
