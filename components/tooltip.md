# Tooltip 文字提示

鼠标悬停在触发器上时，在下方渐显一段提示内容。仅桌面端悬停触发，移动端点击不会误触发。

## 基础用法

将鼠标悬停在触发器上查看提示（仅桌面端生效）。

<TooltipDemo />

<details>
<summary>查看代码</summary>

<<< @/components/tooltip-demo.vue

</details>

## Props

| 参数       | 说明                         | 类型     | 默认值 |
| ---------- | ---------------------------- | -------- | ------ |
| `yOffset`  | 提示框相对触发的垂直偏移(px) | `number` | `12`   |
| `xOffset`  | 提示框水平偏移(px)           | `number` | `12`   |
| `duration` | 渐显/渐隐动画时长(ms)        | `number` | `300`  |

## 插槽

| 插槽名    | 说明         |
| --------- | ------------ |
| `default` | 触发区域内容 |
| `tip`     | 提示框内容   |

## 说明

提示框采用纯 CSS 方案实现，通过 `@media (any-hover: hover) and (any-pointer: fine)` 媒体查询限定，仅在具备悬停能力且指针为精细设备的桌面端 `:hover` 时触发渐显；移动端（触屏点击）不会触发。因此动画与位置完全由 CSS 过渡与变量控制，无需 JS 事件，也就不存在移动端点击误触发的问题。

## 完整示例

```vue
<template>
    <Tooltip :y-offset="16" :x-offset="0" :duration="400">
        <span>悬停查看提示</span>
        <template #tip>
            <div class="tip">提示内容</div>
        </template>
    </Tooltip>
</template>

<script setup lang="ts">
import { Tooltip } from "@a-drowned-fish/rox-v"
</script>
```
