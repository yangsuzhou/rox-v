<template>
    <div style="padding: 16px; background: #fafafa; border-radius: 8px">
        当前视口尺寸：<b>{{ width }} × {{ height }}</b>
        <div style="margin-top: 8px; font-size: 13px; color: #888">调整浏览器窗口大小即可实时更新</div>
    </div>
</template>

<script setup lang="ts">
import { useClient } from "@a-drowned-fish/rox-v"

const { width, height } = useClient()
</script>
