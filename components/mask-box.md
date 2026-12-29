# MaskBox 遮罩容器

在内容之上覆盖一层可渐隐渐显的遮罩，常用于图片/卡片的悬停浮层效果。遮罩层支持自定义背景色与高斯模糊，并在悬停时以过渡动画渐显。

## 基础用法

将鼠标移入卡片查看遮罩渐显效果（仅桌面端生效，移动端不触发）。

<MaskBoxDemo />

<details>
<summary>查看代码</summary>

<<< @/components/mask-box-demo.vue

</details>

## Props

| 参数       | 说明                      | 类型     | 默认值                  |
| ---------- | ------------------------- | -------- | ----------------------- |
| `bg`       | 遮罩层背景色              | `string` | `"rgba(0, 0, 0, 0.32)"` |
| `blur`     | 遮罩层高斯模糊强度        | `string` | `"12px"`                |
| `duration` | 遮罩渐显/渐隐动画时长(ms) | `number` | `900`                   |

## 插槽

| 插槽名  | 说明                         |
| ------- | ---------------------------- |
| `back`  | 底层内容（被遮罩覆盖的部分） |
| `front` | 前层遮罩内容（悬停时显示）   |

## Events

| 事件名  | 说明               | 回调参数                      |
| ------- | ------------------ | ----------------------------- |
| `click` | 点击遮罩容器时触发 | `(event: MouseEvent) => void` |

## 说明

遮罩的触发采用 CSS 媒体查询 `@media (any-hover: hover)` 限定，仅在具备悬停能力的桌面设备生效，移动端点击不会触发遮罩。因此遮罩的动画与定位全部由 CSS 过渡控制，不依赖 JS 事件。

## 完整示例

```vue
<template>
    <MaskBox style="width: 200px; height: 140px" bg="rgba(100, 108, 255, 0.4)" blur="4px">
        <template #back>
            <div class="card">底层内容</div>
        </template>
        <template #front>
            <div class="mask">前层遮罩</div>
        </template>
    </MaskBox>
</template>

<script setup lang="ts">
import { MaskBox } from "@a-drowned-fish/rox-v"
</script>
```
