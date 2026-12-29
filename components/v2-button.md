# V2Button 按钮（V2）

第二代按钮组件。在原生 `<button>` 基础上提供毛玻璃背景（`backdrop-filter: blur`），并内置悬停时背景层自下而上滑入的动画效果。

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

## 说明

组件内部使用 `backdrop-filter` 与 `::after` 伪元素实现悬停动画，`::after` 设置了 `z-index: -1` 以置于文字下层。为避免负层级元素被背景遮挡导致效果不可见，请在按钮外层容器建立一个独立的层叠上下文（如 demo 中给包裹层设置 `position: relative; z-index: 0`），并配合深色或浅色背景以呈现最佳视觉效果。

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
