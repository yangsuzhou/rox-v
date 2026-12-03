<template>
    <section class="nav-bar">
        <div class="logo">Nav</div>

        <Dropdown v-model="visible" style="position: static">
            <div class="toggle" @click="visible = !visible">Toggle</div>

            <template #content>
                <ul class="lang-list">
                    <li class="lang-item" @click="visible = false">汉语</li>
                    <li class="lang-item">英语</li>
                    <li class="lang-item">俄语</li>
                    <li class="lang-item">阿拉伯语</li>
                </ul>
            </template>
        </Dropdown>
    </section>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { Dropdown } from "@a-drowned-fish/rox-v"

const visible = ref(false)
</script>

<style scoped>
.nav-bar {
    position: relative;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 40px;
    height: 60px;
    width: 100%;
    padding: 0 120px;
    border: 2px solid red;
    background-color: transparent;
    color: currentColor;
}

.toggle {
    cursor: pointer;
}

.lang-list {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 5px 10px;
    margin: 0;
    white-space: nowrap;
    list-style: none;
    background-color: gold;
}

.lang-item {
    background-color: blue;
    color: white;
    cursor: pointer;
}
</style>
