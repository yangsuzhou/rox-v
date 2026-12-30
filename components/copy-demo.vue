<template>
    <div style="display: flex; flex-direction: column; gap: 16px">
        <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center">
            <Copy :text="text" @success="onSuccess" @fail="onFail">
                <button class="demo-btn">点击复制</button>
            </Copy>
            <Copy :text="code" @success="onSuccess" @fail="onFail">
                <span class="demo-link">复制代码片段</span>
            </Copy>
            <Copy :text="empty" @success="onSuccess" @fail="onFail">
                <button class="demo-btn">空文本（不会复制）</button>
            </Copy>
        </div>

        <div class="demo-status">状态：{{ status }}</div>

        <textarea v-model="text" class="demo-input" rows="3" placeholder="输入要复制的文本"></textarea>
    </div>
</template>

<script>
import { Copy } from "@a-drowned-fish/rox-v"

export default {
    components: { Copy },
    data() {
        return {
            text: "Hello RoxV Copy",
            code: "const a = 1",
            empty: "",
            status: "等待操作",
        }
    },
    methods: {
        onSuccess(value) {
            this.status = `复制成功：${value}`
        },
        onFail(error) {
            this.status = `复制失败：${error?.message ?? error}`
        },
    },
}
</script>

<style scoped>
.demo-btn {
    padding: 6px 16px;
    border: 1px solid #ccc;
    border-radius: 6px;
    background: #fff;
    cursor: pointer;
    font-size: 14px;
}
.demo-link {
    color: #3451ff;
    text-decoration: underline;
    cursor: pointer;
    font-size: 14px;
}
.demo-status {
    font-size: 12px;
    color: #888;
}
.demo-input {
    width: 100%;
    max-width: 360px;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 13px;
    resize: vertical;
}
</style>
