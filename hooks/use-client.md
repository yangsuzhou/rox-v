# useClient

获取当前视口的宽高，并在窗口尺寸变化时自动更新，SSR 环境下不会报错。

## 基础用法

<UseClientDemo />

<details>
<summary>查看代码</summary>

<<< @/hooks/use-client-demo.vue

</details>

## 签名

```ts
function useClient(): {
    width: Ref<number>;
    height: Ref<number>;
};
```

## 返回值

| 字段     | 说明                       | 类型          |
| -------- | -------------------------- | ------------- |
| `width`  | 视口宽度（`clientWidth`）  | `Ref<number>` |
| `height` | 视口高度（`clientHeight`） | `Ref<number>` |

## 完整示例

```vue
<template>
    <div>当前视口：{{ width }} × {{ height }}</div>
</template>

<script setup lang="ts">
import { useClient } from "@a-drowned-fish/rox-v";

const { width, height } = useClient();
</script>
```
