import { defineConfig } from "vitepress"
import { fileURLToPath, URL } from "node:url"

const base = process.env.VITEPRESS_BASE || "/rox-v/"

export default defineConfig({
    title: "RoxV 组件库",
    description: "@a-drowned-fish/rox-v Vue3 组件与 Hooks 使用文档",
    lang: "zh-CN",
    base,
    head: [["link", { rel: "icon", href: `${base}favicon.ico` }]],
    themeConfig: {
        nav: [{ text: "首页", link: "/" }],
        sidebar: [
            {
                text: "开始",
                items: [{ text: "快速开始", link: "/index" }],
            },
            {
                text: "组件",
                items: [
                    { text: "Button 按钮", link: "/components/button" },
                    { text: "V2Button 按钮（V2）", link: "/components/v2-button" },
                    { text: "Input 输入框", link: "/components/input" },
                    { text: "InputOtp 验证码输入框", link: "/components/input-otp" },
                    { text: "Popup 弹窗", link: "/components/popup" },
                    { text: "Tab 选项卡", link: "/components/tab" },
                    { text: "Slider 轮播图", link: "/components/slider" },
                    // { text: "Menu 菜单", link: "/components/menu" },
                    { text: "SingleSelect 单选", link: "/components/single-select" },
                    // { text: "Select 下拉选择", link: "/components/select" },
                    { text: "SliderCaptcha 滑块验证", link: "/components/slider-captcha" },
                    { text: "CountDown 倒计时", link: "/components/count-down" },
                    { text: "Panel 面板", link: "/components/panel" },
                    { text: "Collapse 折叠面板", link: "/components/collapse" },
                    { text: "Dropdown 下拉层", link: "/components/dropdown" },
                    { text: "TriggerDown 下展触发器", link: "/components/trigger-down" },
                    { text: "Loading 加载", link: "/components/loading" },
                    { text: "Spin 加载容器", link: "/components/spin" },
                    { text: "Toast 轻提示", link: "/components/toast" },
                    // { text: "DropMenu 下拉菜单", link: "/components/dropmenu" },
                    { text: "FrameSlide 相框滑块", link: "/components/frame-slide" },
                    { text: "FadeInOut 淡入淡出", link: "/components/fade-in-out" },
                    { text: "FadeInOutSlideDot 淡入淡出圆点", link: "/components/fade-in-out-slide-dot" },
                    { text: "GradientArea 渐变区域", link: "/components/gradient-area" },
                    { text: "Media 媒体懒加载", link: "/components/media" },
                    { text: "MasonryWall 瀑布流", link: "/components/masonry-wall" },
                    { text: "XIcon 关闭图标", link: "/components/x-icon" },
                    { text: "ToTopIcon 回到顶部", link: "/components/to-top-icon" },
                    { text: "CirclePlus 圆形加号", link: "/components/circle-plus" },
                    { text: "ScrollingParallax 滚动视差", link: "/components/scrolling-parallax" },
                    { text: "SlotMachineNum 数字老虎机", link: "/components/slot-machine-num" },
                    { text: "MaskBox 遮罩容器", link: "/components/mask-box" },
                    { text: "MoreX 汉堡/关闭切换", link: "/components/more-x" },
                    { text: "SlideToggle 内容切换", link: "/components/slide-toggle" },
                    { text: "Tooltip 文字提示", link: "/components/tooltip" },
                    { text: "WeirdScroll 拖拽翻页", link: "/components/weird-scroll" },
                    { text: "V2WeirdScroll 拖拽翻页（V2）", link: "/components/v2-weird-scroll" },
                    { text: "Copy 复制", link: "/components/copy" },
                ],
            },
            {
                text: "指令",
                items: [
                    { text: "v-lazy 图片懒加载", link: "/components/lazy" },
                    { text: "v-fade 淡入显隐", link: "/components/fade" },
                    { text: "v-slide-in 淡入显隐 (推荐)", link: "/components/slide-in" },
                ],
            },
            {
                text: "Hooks",
                items: [
                    { text: "useIntersectionObserver", link: "/hooks/use-intersection-observer" },
                    { text: "useScrollToElement", link: "/hooks/use-scroll-to-element" },
                    { text: "useScrollToCenter", link: "/hooks/use-scroll-to-center" },
                    { text: "useScrollToEdge", link: "/hooks/use-scroll-to-edge" },
                    { text: "useScrollIntoElement (推荐)", link: "/hooks/use-scroll-into-element" },
                    { text: "useHorizontal", link: "/hooks/use-horizontal" },
                    { text: "useDocumentVisibility", link: "/hooks/use-document-visibility" },
                    { text: "useClient", link: "/hooks/use-client" },
                ],
            },
            {
                text: "工具",
                items: [{ text: "tick 轮询工具", link: "/tick" }],
            },
        ],
        socialLinks: [{ icon: "npm", link: "https://www.npmjs.com/package/@a-drowned-fish/rox-v" }],
        footer: {
            message: "基于 MIT 协议开源",
            copyright: "Copyright © 2024-present Monster UI",
        },
    },
    vite: {
        resolve: {
            alias: {
                "@": fileURLToPath(new URL("./", import.meta.url)),
            },
        },
        ssr: {
            noExternal: [/@a-drowned-fish\/rox-v/, /fish-helper/, /@punish\/masonry-wall/, "@punish/slider-captcha"],
        },
    },
})
