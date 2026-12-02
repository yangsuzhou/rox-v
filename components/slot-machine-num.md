# SlotMachineNum 数字老虎机

## 基础用法

<SlotMachineNumDemo />

<details>
<summary>查看代码</summary>

<<< @/components/slot-machine-num-demo.vue

</details>

## Props

| 参数               | 说明                                                    | 类型               | 默认值                            |
| ------------------ | ------------------------------------------------------- | ------------------ | --------------------------------- |
| `target`           | 目标值，会被逐位拆分；非数字字符（如 `.`、`¥`）原样展示 | `string \| number` | -                                 |
| `duration`         | 单次滚动动画时长（ms）                                  | `number`           | `1500`                            |
| `delay`            | 动画延迟（ms）                                          | `number`           | `0`                               |
| `direction`        | 滚动方向（当前实现为向上滚动）                          | `"up" \| "down"`   | `"up"`                            |
| `itemHeight`       | 每一位数字的高度（px）                                  | `number`           | `22`                              |
| `gap`              | 字符之间的间距（px）                                    | `number`           | `0`                               |
| `easing`           | 滚动动画的缓动函数                                      | `string`           | `"cubic-bezier(0.16, 1, 0.3, 1)"` |
| `itemClass`        | 单个字符的类名                                          | `string`           | `""`                              |
| `itemStyle`        | 单个字符的内联样式                                      | `StyleValue`       | `{}`                              |
| `emptyCharVisible` | 目标值中的空格是否占位显示                              | `boolean`          | `true`                            |

## 完整示例

```vue
<template>
    <div style="display: flex; align-items: baseline; gap: 4px">
        <span style="font-size: 24px; color: #666">¥</span>
        <SlotMachineNum
            :target="price"
            :item-height="40"
            :gap="2"
            :duration="1200"
            :item-style="{ fontSize: '40px', fontWeight: 700, color: '#646cff' }"
        />
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { SlotMachineNum } from "@a-drowned-fish/rox-v";

const price = ref("1288.50");
</script>
```
