<template>
    <div style="display: flex; flex-direction: column; gap: 16px">
        <Spin :visible="loading" bg="rgba(255, 255, 255, 0.6)" dot-color="#646cff">
            <div style="height: 140px; border: 1px solid #eee; border-radius: 8px; display: flex; align-items: center; justify-content: center">
                内容区域，加载时被遮罩
            </div>
        </Spin>
        <div>
            <button @click="loading = !loading">{{ loading ? "结束加载" : "开始加载" }}</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { Spin } from "@a-drowned-fish/rox-v"

const loading = ref(true)
</script>
