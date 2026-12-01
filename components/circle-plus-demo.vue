<template>
    <div style="display: flex; flex-wrap: wrap; gap: 32px; align-items: center">
        <CirclePlus />
        <CirclePlus :size="140" inner-percent="70%" color="#646cff" :stroke-width="4" :duration="300" />
        <CirclePlus :size="80" inner-percent="35%" color="#42b883" :stroke-width="2" />
    </div>
</template>

<script setup lang="ts">
import { CirclePlus } from "@a-drowned-fish/rox-v"
</script>
