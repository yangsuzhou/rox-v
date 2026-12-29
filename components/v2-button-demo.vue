<template>
    <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center">
        <div style="position: relative; z-index: 0; background: #1a171b; padding: 24px; border-radius: 8px">
            <V2Button mode="light">Light 模式</V2Button>
        </div>
        <div style="position: relative; z-index: 0; background: #f5f5f5; padding: 24px; border-radius: 8px">
            <V2Button mode="dark">Dark 模式</V2Button>
        </div>
        <div style="position: relative; z-index: 0; background: #1a171b; padding: 24px; border-radius: 8px">
            <V2Button mode="light" padding="8px 20px" :duration="600">自定义动画</V2Button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { V2Button } from "@a-drowned-fish/rox-v"
</script>
