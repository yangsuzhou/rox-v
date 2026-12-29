# MoreX 汉堡/关闭切换

「三条横杠」与「关闭 ✕」之间切换的图标按钮。点击时三条线先向中心合并，再由中心变换成 ✕，展开时可使用 `xColor` 为 ✕ 指定新颜色。

## 基础用法

点击图标查看三条线与 ✕ 的切换动画。

<MoreXDemo />

<details>
<summary>查看代码</summary>

<<< @/components/more-x-demo.vue

</details>

## Props

| 参数         | 说明                  | 类型     | 默认值      |
| ------------ | --------------------- | -------- | ----------- |
| `lineWidth`  | 单条横线宽度(px)      | `number` | `16`        |
| `lineHeight` | 单条横线高度(px)      | `number` | `1`         |
| `lineColor`  | 三条横杠颜色          | `string` | `"#ffffff"` |
| `xColor`     | 展开为 ✕ 时的线条颜色 | `string` | `"#ffffff"` |
| `lineGap`    | 横线之间的间距(px)    | `number` | `4`         |
| `duration`   | 切换动画时长(ms)      | `number` | `300`       |

## 双向绑定

组件通过 `v-model` 控制展开状态（`true` 为 ✕，`false` 为三条横杠），也可直接点击图标切换。

```vue
<MoreX v-model="expanded" />
```

## 说明

动画由 `transform` 与 `opacity` 过渡驱动，并开启 `will-change` 与 `backface-visibility` 优化，保证切换流畅。

## 完整示例

```vue
<template>
    <MoreX v-model="expanded" line-color="#ffffff" x-color="#e5484d" :line-width="24" :line-gap="5" />
</template>

<script setup lang="ts">
import { ref } from "vue"
import { MoreX } from "@a-drowned-fish/rox-v"

const expanded = ref(false)
</script>
```
