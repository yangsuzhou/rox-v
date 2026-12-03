# Dropdown 下拉层

基于 `v-model` 控制显隐的轻量下拉容器。触发元素由默认插槽提供，下拉内容由 `content` 插槽提供，展开 / 收起时带有纵向位移过渡动画。

## 基础用法

<DropdownDemo />

<details>
<summary>查看代码</summary>

<<< @/components/dropdown-demo.vue

</details>

## Props

| 参数       | 说明                      | 类型      | 默认值  |
| ---------- | ------------------------- | --------- | ------- |
| `v-model`  | 是否展开                  | `boolean` | `false` |
| `duration` | 展开 / 收起动画时长（ms） | `number`  | `300`   |

## ⚠️ 重要：相对于组件自身父元素定位时，需添加 `position: static`

`Dropdown` 的根节点 `.rox-v-dropdown-box` 默认是 `position: relative`，下拉内容层 `position: absolute; top: 100%` 正是以它为基准定位。

**当内容层的定位基准必须是「组件的直接父元素」而非组件本身时，必须给 `Dropdown` 显式添加 `position: static`**，使组件不再作为 `absolute` 的定位参照物，内容层便会以最近的已定位祖先（即组件的父元素）为基准定位。

典型场景是导航栏：父级 `section` 为 `position: relative`，`Dropdown` 加 `position: static` 后，下拉内容便以导航栏为基准定位，而不是相对组件自身这一小段触发器。

```vue
<section style="position: relative; height: 60px">
    <Dropdown v-model="visible" style="position: static">
        <div @click="visible = !visible">Toggle</div>
        <template #content> ... </template>
    </Dropdown>
</section>
```

> 默认情况下组件相对自身定位即可；只有当你希望下拉内容以父元素的边界（宽高、内边距等）为基准对齐时，才**必须**加上 `position: static`。

## 插槽

| 插槽名    | 说明                                   |
| --------- | -------------------------------------- |
| `default` | 触发区域（如按钮、文本等），始终渲染   |
| `content` | 下拉内容，仅在展开时渲染并播放过渡动画 |
