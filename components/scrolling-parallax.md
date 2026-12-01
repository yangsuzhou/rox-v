# ScrollingParallax 滚动视差

## 基础用法

<ScrollingParallaxDemo />

<details>
<summary>查看代码</summary>

<<< @/components/scrolling-parallax-demo.vue

</details>

## Props

| 参数            | 说明                                                        | 类型     | 默认值                  |
| --------------- | ----------------------------------------------------------- | -------- | ----------------------- |
| `height`        | 区块总高度（支持任意 CSS 长度）                             | `string` | `"calc(100vh + 500px)"` |
| `wordMt`        | 文字区域的顶部内边距（控制文字距区块顶部的距离）            | `string` | `"160px"`               |
| `stopYRatio`    | 开始淡出的滚动位置阈值，取值为相对视口高度的比例（0 ~ 1）   | `number` | `0.75`                  |
| `stopFadeRatio` | 完全淡出时的滚动位置阈值，取值为相对视口高度的比例（0 ~ 1） | `number` | `1`                     |
| `wordScaleStep` | 每滚动 1px 的缩放增量（滚动越多，文字越大）                 | `number` | `5e-4`（0.0005）        |
| `wordYStep`     | 每滚动 1px 的位移增量（px）                                 | `number` | `0.15`                  |

## Slots

| 插槽名    | 说明                                                         |
| --------- | ------------------------------------------------------------ |
| `default` | 背景内容，铺满整个区块；子元素高度会被撑满（`height: 100%`） |
| `word`    | 前景文字 / 动画内容，默认带白色文字样式，随滚动产生视差效果  |

## 完整示例

```vue
<template>
    <ScrollingParallax height="calc(100vh + 400px)" word-mt="200px" :stop-y-ratio="0.2" :stop-fade-ratio="0.75">
        <img src="/cover.jpg" alt="cover" style="width: 100%; height: 100%; object-fit: cover" />
        <template #word>
            <h1 class="hero-title">Monster UI</h1>
        </template>
    </ScrollingParallax>
</template>

<script setup lang="ts">
import { ScrollingParallax } from "@a-drowned-fish/rox-v"
</script>

<style scoped>
.hero-title {
    color: #fff;
    font-size: 56px;
}
</style>
```
