# CirclePlus 圆形加号

## 基础用法

<CirclePlusDemo />

<details>
<summary>查看代码</summary>

<<< @/components/circle-plus-demo.vue

</details>

## 悬停卡片时淡入并旋转 180°

<CirclePlusGroupDemo />

<details>
<summary>查看代码</summary>

<<< @/components/circle-plus-group-demo.vue

</details>

如果不使用 Tailwind，等价写法如下：

```vue
<template>
    <section class="card">
        <section class="action">
            <CirclePlus :size="48" color="#646cff" :duration="400" />
        </section>
    </section>
</template>

<style scoped>
.card {
    padding: 16px;
    border-radius: 12px;
    background: #f8f9fb;
}

.action {
    transition:
        opacity 0.3s,
        transform 0.3s;
    will-change: opacity, transform;
    opacity: 0;
}

.card:hover .action {
    opacity: 1;
    transform: rotate(180deg);
}
</style>
```

使用 Tailwind + `group` 时的写法（对应 `group-hover/card:opacity-100 group-hover/card:rotate-180`）：

```vue
<template>
    <section class="group/card">
        <section
            class="opacity-0 transition-[opacity,transform] duration-300 will-change-[opacity,transform] group-hover/card:rotate-180 group-hover/card:opacity-100"
        >
            <CirclePlus :size="48" color="#646cff" :duration="400" />
        </section>
    </section>
</template>
```

## Props

| 参数           | 说明                                        | 类型               | 默认值      |
| -------------- | ------------------------------------------- | ------------------ | ----------- |
| `size`         | 主体尺寸（px，同时决定外圈容器与 SVG 大小） | `number`           | `100`       |
| `innerPercent` | 内部加号线段的长度占 `size` 的比例          | `string \| number` | `"50%"`     |
| `color`        | 加号与圆环颜色                              | `string`           | `"#ffffff"` |
| `strokeWidth`  | 圆环描边宽度（px）                          | `number`           | `3`         |
| `duration`     | 悬停旋转动画时长（ms）                      | `number`           | `600`       |

## 完整示例

```vue
<template>
    <div style="background: #223; padding: 24px; display: inline-block" @click="onAdd">
        <CirclePlus :size="120" inner-percent="60%" color="#646cff" :stroke-width="4" :duration="400" />
    </div>
</template>

<script setup lang="ts">
import { CirclePlus } from "@a-drowned-fish/rox-v"

function onAdd() {
    console.log("add")
}
</script>
```
