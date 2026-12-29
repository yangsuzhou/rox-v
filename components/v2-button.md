# V2Button 按钮（V2）

## 基础用法

<V2ButtonDemo />

<details>
<summary>查看代码</summary>

<<< @/components/v2-button-demo.vue

</details>

## Props

| 参数       | 说明                | 类型                              | 默认值        |
| ---------- | ------------------- | --------------------------------- | ------------- |
| `mode`     | 外观模式            | `"light" \| "dark"`               | `"light"`     |
| `padding`  | 内边距              | `string`                          | `"12px 32px"` |
| `blur`     | 毛玻璃模糊度        | `string`                          | `"8px"`       |
| `duration` | 悬停动画时长(ms)    | `number`                          | `300`         |
| `type`     | 原生 button 的 type | `"button" \| "submit" \| "reset"` | `"button"`    |

### `mode` 说明

- `light`：白色文字、半透明灰色背景、白色描边，适合深色背景。
- `dark`：黑色文字、透明背景、黑色描边，适合浅色背景。

悬停时两种模式的文字色会自动反转，并由伪元素背景层滑入填充。

## 事件

| 事件名  | 说明           | 回调参数                  |
| ------- | -------------- | ------------------------- |
| `click` | 点击按钮时触发 | `(e: MouseEvent) => void` |

## 插槽

| 插槽名    | 说明     |
| --------- | -------- |
| `default` | 按钮内容 |

## 完整示例

```vue
<template>
    <div style="position: relative; z-index: 0; background: #1a171b; padding: 24px">
        <V2Button mode="light" @click="onClick">按钮</V2Button>
    </div>
</template>

<script setup lang="ts">
import { V2Button } from "@a-drowned-fish/rox-v"

function onClick() {
    console.log("clicked")
}
</script>
```
