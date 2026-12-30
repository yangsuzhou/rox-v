# Copy 复制

将 `text` 参数传入的文本写入剪贴板。点击插槽内容触发复制，成功时派发 `success` 事件，失败时派发 `fail` 事件；`text` 为空时不会执行复制，也不会派发任何事件。

## 基础用法

点击插槽内的任意内容即可复制 `text`，复制结果会通过事件回调返回。

<CopyDemo />

<details>
<summary>查看代码</summary>

<<< @/components/copy-demo.vue

</details>

## Props

| 参数   | 说明         | 类型     | 默认值 |
| ------ | ------------ | -------- | ------ |
| `text` | 要复制的文本 | `string` | `""`   |

## 事件

| 事件名    | 说明           | 回调参数                 |
| --------- | -------------- | ------------------------ |
| `success` | 复制成功后触发 | `(text: string) => void` |
| `fail`    | 复制失败时触发 | `(error: Error) => void` |

## 插槽

| 插槽名    | 说明               |
| --------- | ------------------ |
| `default` | 触发复制的区域内容 |

## 说明

- `text` 为空字符串时直接返回，既不复制也不会触发 `success` / `fail`。

## 完整示例

```vue
<template>
    <Copy text="要复制的文本" @success="onSuccess" @fail="onFail">
        <button>点击复制</button>
    </Copy>
</template>

<script setup lang="ts">
import { Copy } from "@a-drowned-fish/rox-v"

function onSuccess(text: string) {
    console.log("复制成功：", text)
}

function onFail(error: Error) {
    console.warn("复制失败：", error.message)
}
</script>
```
