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
