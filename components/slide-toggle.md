# SlideToggle 内容切换

当 `changeBy` 变化时，以「淡出并位移 → 淡入并归位」的两段级联动画切换内容。可配置方向、位移距离与两段动画之间的间隔。

## 基础用法

点击按钮改变 `changeBy`，触发内容切换动画。

<SlideToggleDemo />

<details>
<summary>查看代码</summary>

<<< @/components/slide-toggle-demo.vue

</details>

## Props

| 参数        | 说明                                               | 类型                         | 默认值       |
| ----------- | -------------------------------------------------- | ---------------------------- | ------------ |
| `changeBy`  | 切换标识，值变化即触发动画（必填）                 | `number \| string`           | —            |
| `delay`     | 两段动画之间的间隔(ms)                             | `number`                     | `10`         |
| `duration`  | 单段动画时长(ms)                                   | `number`                     | `200`        |
| `direction` | 位移方向，`horizontal` 沿 X 轴，`vertical` 沿 Y 轴 | `"horizontal" \| "vertical"` | `"vertical"` |
| `offset`    | 位移距离                                           | `string`                     | `"30px"`     |

## 插槽

| 插槽名    | 说明         |
| --------- | ------------ |
| `default` | 被切换的内容 |

## 完整示例

```vue
<template>
    <SlideToggle :change-by="count" direction="horizontal" offset="60px" :duration="300" :delay="120"> 内容 {{ count }} </SlideToggle>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SlideToggle } from "@a-drowned-fish/rox-v"

const count = ref(0)
</script>
```
