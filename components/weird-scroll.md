# WeirdScroll 拖拽翻页

横向排列的一组卡片，支持手指/鼠标拖拽跟手滑动，松开时超过阈值自动切换到上一张或下一张。首位与末位分别保留 `xPad` 留白，中间项之间按 `gap` 排布。

## 基础用法

拖拽卡片左右滑动，松手后根据拖拽距离判定翻页。

<WeirdScrollDemo />

<details>
<summary>查看代码</summary>

<<< @/components/weird-scroll-demo.vue

</details>

## Props

| 参数       | 说明                                                | 类型       | 默认值 |
| ---------- | --------------------------------------------------- | ---------- | ------ |
| `items`    | 数据列表（必填）                                    | `Array<T>` | `[]`   |
| `gap`      | 相邻项之间的间距(px)                                | `number`   | `12`   |
| `offset`   | 预留偏移参数(px)                                    | `number`   | —      |
| `xPad`     | 首项距左侧、末项距右侧的留白(px)                    | `number`   | `20`   |
| `boundary` | 翻页阈值系数，拖拽距离超过 `项宽 × boundary` 时切换 | `number`   | `0.2`  |

## 插槽

| 插槽名 | 说明                       | 作用域参数                   |
| ------ | -------------------------- | ---------------------------- |
| `item` | 每一项的渲染内容           | `{ item: T; index: number }` |
| `pos`  | 附加在容器上的内容（占位） | `{ index: number }`          |

## Events

| 事件名   | 说明               | 回调参数                  |
| -------- | ------------------ | ------------------------- |
| `change` | 当前索引变化时触发 | `(index: number) => void` |

## 说明

- 手势基于 `pointer` 事件实现，拖拽过程中列表跟手位移，松开时按 `boundary` 阈值决定是否翻页。
- 首项距左侧固定为 `xPad`；切换到末项时，滚动长度按「容器宽度 - 2 × xPad - 内容总宽」计算，保证末项距右侧同样为 `xPad`。
- 中间项之间按 `gap` 留白，切换时上一张会在视口内露出 `gap` 的宽度。
- 容器设置了 `touch-action: pan-y`，拖拽横向滑动不会干扰纵向页面滚动。

## 完整示例

```vue
<template>
    <WeirdScroll :items="list" :gap="12" :x-pad="20" :boundary="0.25" @change="onChange">
        <template #item="{ item }">
            <div class="card">{{ item }}</div>
        </template>
        <template #pos="{ index }">
            <div class="pos">当前索引：{{ index }}</div>
        </template>
    </WeirdScroll>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { WeirdScroll } from "@a-drowned-fish/rox-v"

const list = ref(["Item 1", "Item 2", "Item 3", "Item 4"])

function onChange(index: number) {
    console.log("current index:", index)
}
</script>
```
