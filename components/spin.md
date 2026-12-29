# Spin 加载容器

包裹内容并提供加载遮罩的容器组件。内部复用 `Loading` 组件，加载时以三点弹跳动画覆盖在内容之上，移除遮罩后即恢复正常展示。

## 基础用法

<SpinDemo />

<details>
<summary>查看代码</summary>

<<< @/components/spin-demo.vue

</details>

## Props

`Spin` 的 Props 完整继承自 [Loading](/components/loading)，即所有 `Loading` 的参数都可以直接透传给 `Spin`。

| 参数        | 说明             | 类型      | 默认值          |
| ----------- | ---------------- | --------- | --------------- |
| `visible`   | 是否显示加载遮罩 | `boolean` | `false`         |
| `bg`        | 遮罩背景色       | `string`  | `"transparent"` |
| `dotColor`  | 圆点颜色         | `string`  | `"#1a171b"`     |
| `dotSize`   | 圆点尺寸         | `string`  | `"8px"`         |
| `dotGap`    | 圆点间距         | `string`  | `"4px"`         |
| `amplitude` | 弹跳幅度         | `string`  | `"15px"`        |
| `count`     | 圆点数量         | `number`  | `3`             |
| `delay`     | 圆点动画延迟(ms) | `number`  | `200`           |
| `duration`  | 动画时长(ms)     | `number`  | `1000`          |

## 插槽

| 插槽名    | 说明                   |
| --------- | ---------------------- |
| `default` | 被包裹的、需加载的内容 |

## 说明

`Spin` 根节点自身为 `position: relative`，遮罩按 `position: absolute` 铺满根节点。因此无需再手动为父级设置定位，直接包裹插入即可。若内部内容高度不确定，建议给内部内容设定尺寸，以获得正确的遮罩范围。

## 完整示例

```vue
<template>
    <Spin :visible="loading" bg="rgba(255, 255, 255, 0.6)" dot-color="#646cff">
        <div class="content">内容区域</div>
    </Spin>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { Spin } from "@a-drowned-fish/rox-v"

const loading = ref(true)
</script>
```
