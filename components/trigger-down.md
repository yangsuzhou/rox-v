# TriggerDown 下展触发器

当鼠标移入（或点击）触发区域时，在触发器下方展开内容的容器组件。收起时带有向上收起的滑动过渡动画，常用于下拉菜单、展开面板等场景。

## 基础用法（导航栏场景）

下面是一个真实的导航栏用法：父级 `section` 为 `position: relative`，两个 `Triggerdown` 都设置 `position: static; height: 100%`，从而以导航栏为定位基准、并让高度与父元素一致。

<TriggerDownDemo />

<details>
<summary>查看代码</summary>

<<< @/components/trigger-down-demo.vue

</details>

### 实例说明

| 实例                 | 关键配置                                                                                             | 说明                                                                                                                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 第一个 `Triggerdown` | `trigger="click"`、`#mask` 插槽、`mask="{ top: '60px', right: '120px', left: '120px', zIndex: -1 }"` | 点击展开，通过 `mask` 插槽渲染半透明模糊遮罩；通过 `top/right/left` 固定遮罩区域：`top: 60px` 跳过顶部导航栏，左右各留 `120px` 与导航栏内边距对齐，使遮罩只覆盖内容区而不出现「顶部一半黑一半白」的割裂感 |
| 第二个 `Triggerdown` | `trigger="hover"`、`content-position="{ left: 'initial', right: 'initial' }"`                        | 悬停展开、移出收起；`contentPosition` 覆盖默认的 `left/right = 0`，使下拉内容贴合触发器实际宽度而不是撑满根节点                                                                                           |

- `class="ttd-box"` 配合 `.ttd-box:hover .ttd` 实现触发器悬停时的下划线反馈。
- `height: 100%` 是必须的：父级 `section` 高度为 `60px`，组件高度需与父元素完全一致，否则会出现 hover 误判（见下文「组件高度必须与父元素一致」）。

## ⚠️ 重要：组件高度必须与父元素一致

推荐写法：

```vue
<!-- 父元素给定明确高度 -->
<section style="height: 60px; display: flex; align-items: center">
    <!-- 组件高度与父元素完全一致 -->
    <Triggerdown style="height: 100%">
        <div>触发器</div>
        <template #content> ... </template>
    </Triggerdown>
</section>
```

> 简单来说：**Triggerdown 不应该去决定高度，它只负责「占满父元素」**。请把高度约束交给外部父元素，并保证组件跟随父元素高度，二者务必一致。

## ⚠️ 重要：相对于组件自身父元素定位时，需添加 `position: static`

`Triggerdown` 的根节点 `.rox-v-trigger-down-box` 默认是 `position: relative`，下拉内容层则是以此为基准的 `position: absolute; top: 100%`。

**当内容层的定位基准必须是「组件的直接父元素」，而不是组件本身时，必须给 `Triggerdown` 显式添加 `position: static`**，让组件不再生成定位基准（不成为 `absolute` 的参照物），内容层便会跳过组件、以最近的已定位祖先（即组件的父元素）为基准定位。

典型场景是导航栏：父级 `section` 为 `position: relative`，`Triggerdown` 同时设置 `position: static` 与 `height: 100%`，既以导航栏为定位基准，又让高度与父元素一致。

```vue
<section style="position: relative; height: 60px; display: flex; align-items: center">
    <Triggerdown v-model="visible" style="position: static; height: 100%">
        <div>触发器</div>
        <template #content>
            <ul class="menu"> ... </ul>
        </template>
    </Triggerdown>
</section>
```

> 若父元素本身没有定位，且不做任何调整，组件默认的 `position: relative` 会让内容层相对组件自身定位；一旦你希望以父元素为基准（例如父元素有内边距、或用父元素的宽高约束下拉内容），就**一定要**加上 `position: static`。

## Props

| 参数              | 说明                                         | 类型                                   | 默认值    |
| ----------------- | -------------------------------------------- | -------------------------------------- | --------- |
| `v-model`         | 是否展开                                     | `boolean`                              | `false`   |
| `trigger`         | 触发方式，`hover` 悬停触发，`click` 点击触发 | `"hover" \| "click"`                   | `"hover"` |
| `duration`        | 展开 / 收起动画时长（ms）                    | `number`                               | `300`     |
| `zIndex`          | 组件层级，作用于根节点与内容层               | `number`                               | `999`     |
| `forbiddenScroll` | 展开时是否禁止页面滚动                       | `boolean`                              | `true`    |
| `mask`            | 遮罩配置                                     | `{ top, left, right, bottom, zIndex }` | `{}`      |
| `contentPosition` | 内容层相对根节点的左右偏移                   | `{ left, right }`                      | `{}`      |

## 插槽

| 插槽名    | 说明                                       |
| --------- | ------------------------------------------ |
| `default` | 触发器区域，始终渲染                       |
| `content` | 下拉内容，仅在展开时渲染并播放滑动过渡动画 |
| `mask`    | 可选遮罩层，提供该插槽时才渲染             |

## 说明

- `trigger="hover"` 时，内容层与触发器的热区由同一个根盒子统一管理，因此**根盒子高度必须与父元素一致**（详见上文「重要」一节）。
- `trigger="click"` 时，点击外部会自动收起，不受高度问题影响，但同样建议保持高度一致以获得正确的视觉热区。
