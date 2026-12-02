<template>
    <div>
        <div style="display: flex; align-items: baseline; gap: 4px">
            <span style="font-size: 24px; color: #666">¥</span>
            <SlotMachineNum :target="price" :item-height="40" :gap="2" :duration="1200" :item-style="numStyle" />
        </div>
        <div style="margin-top: 16px; display: flex; gap: 8px">
            <Button @click="randomPrice">随机金额</Button>
            <Button @click="price = '2025'">固定 2025</Button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { Button, SlotMachineNum } from "@a-drowned-fish/rox-v"

const price = ref("1288.50")
const numStyle = { fontSize: "40px", fontWeight: 700, color: "#646cff" }

function randomPrice() {
    price.value = (Math.random() * 10000).toFixed(2)
}
</script>
