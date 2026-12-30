# V2WeirdScroll 拖拽翻页（V2）

相比 [WeirdScroll 拖拽翻页](/components/weird-scroll)，V2 版本改用 统一鼠标与触摸、支持 自动重新测量，并合并位移更新。

## 基础用法

拖拽卡片左右滑动，松手后根据拖拽距离判定翻页。

<V2WeirdScrollDemo />

<details>
<summary>查看代码</summary>

<<< @/components/v2-weird-scroll-demo.vue

</details>

## Props

| 参数       | 说明                                                    | 类型     | 默认值 |
| ---------- | ------------------------------------------------------- | -------- | ------ |
| `items`    | 数据列表（必填）                                        | `Array`  | `[]`   |
| `gap`      | 相邻项之间的间距(px)                                    | `number` | `12`   |
| `offset`   | 预留偏移参数(px)                                        | `number` | —      |
| `xPad`     | 首项距左侧、末项距右侧的留白(px)                        | `number` | `20`   |
| `boundary` | 翻页阈值系数，拖拽距离超过 `项宽 × boundary` 时切换翻页 | `number` | `0.2`  |

## 插槽

| 插槽名 | 说明                       | 作用域参数                     |
| ------ | -------------------------- | ------------------------------ |
| `item` | 每一项的渲染内容           | `{ item: any; index: number }` |
| `pos`  | 附加在容器上的内容（占位） | `{ index: number }`            |

## 事件

| 事件名   | 说明                                                    | 回调参数                  |
| -------- | ------------------------------------------------------- | ------------------------- |
| `change` | 当前索引变化时触发（翻页成功或 `items` 变更后索引修正） | `(index: number) => void` |

## 完整示例

```vue
<template>
    <V2WeirdScroll :items="list" :gap="12" :x-pad="20" :boundary="0.25" @change="onChange">
        <template #item="{ item }">
            <div class="card">{{ item }}</div>
        </template>
        <template #pos="{ index }">
            <div class="pos">当前索引：{{ index }}</div>
        </template>
    </V2WeirdScroll>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { V2WeirdScroll } from "@a-drowned-fish/rox-v"

const list = ref(["Item 1", "Item 2", "Item 3", "Item 4"])

function onChange(index: number) {
    console.log("current index:", index)
}
</script>
```
