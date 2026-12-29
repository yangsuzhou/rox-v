<template>
    <div style="display: flex; flex-wrap: wrap; gap: 40px; align-items: center; padding: 24px; background: #1a171b; border-radius: 12px">
        <div style="text-align: center">
            <MoreX />
            <div style="margin-top: 8px; font-size: 12px; color: #aaa">点击切换</div>
        </div>

        <div style="text-align: center">
            <MoreX :line-width="26" :line-height="2" :line-gap="6" />
            <div style="margin-top: 8px; font-size: 12px; color: #aaa">尺寸参数</div>
        </div>

        <div style="text-align: center">
            <MoreX line-color="#ffffff" x-color="#e5484d" />
            <div style="margin-top: 8px; font-size: 12px; color: #aaa">xColor 换色</div>
        </div>

        <div style="text-align: center">
            <MoreX :duration="600" :line-width="24" :line-height="2" :line-gap="5" />
            <div style="margin-top: 8px; font-size: 12px; color: #aaa">duration = 600ms</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { MoreX } from "@a-drowned-fish/rox-v"
</script>
