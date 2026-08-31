// ===== 文章数据（模拟数据，无需后端） =====
const posts = [
  {
    id: 1,
    title: '从零搭建你的第一个 Vue 3 项目',
    category: '前端',
    date: '2026-07-12',
    readTime: '8 分钟',
    gradient: 1,
    summary: '从安装 Vite 到组件通信，带你跑通一个完整项目',
    content: `
# 从零搭建你的第一个 Vue 3 项目

这是「阿北的编程笔记」的系列开篇，我会手把手带你把一个 Vue 3 项目从零跑起来。假设你已经有 Node.js 环境，我们正式开始。

## 一、为什么要用 Vite

Vite 是 Vue 官方推荐的构建工具。它的核心优势是**极快的冷启动**和**按需热更新**，开发体验远比旧一代打包器流畅。打开终端，敲下这条命令：

\`\`\`bash
# 选择一个目录，用 Vite 创建 Vue 项目
npm create vite@latest my-vue-app -- --template vue

# 进入目录并安装依赖
cd my-vue-app
npm install

# 启动开发服务器
npm run dev
\`\`\`

启动成功后，浏览器会打开 **http://localhost:5173**，你已经拥有一个能跑起来的 Vue 3 项目骨架了。

## 二、认识目录结构

Vite 生成的模板结构非常干净，核心文件只有这几个：

- \`index.html\` —— 应用入口的 HTML 文件
- \`src/main.js\` —— 挂载应用的地方
- \`src/App.vue\` —— 根组件
- \`src/components/\` —— 子组件目录

> 提示：在 Vue 里，\`.vue\` 单文件组件（SFC）把模板、脚本、样式写在一起，这也是 Vue 开发的重要习惯。

## 三、组件通信入门

组件是 Vue 的核心概念。父子组件之间最常见的两种通信方式：

- \`props\`：父组件把数据传给子组件
- \`emit\`：子组件抛事件给父组件

### 用 props 传数据

在子组件里声明需要接收的属性：

\`\`\`vue
<template>
  <p>你好，我是 {{ name }}！</p>
</template>

<script setup>
defineProps({
  name: String
})
</script>
\`\`\`

### 用 emit 发事件

子组件通知父组件，使用 \`emit\`：

\`\`\`vue
<script setup>
const emit = defineEmits(['liked'])
</script>

<template>
  <button @click="emit('liked')">点赞</button>
</template>
\`\`\`

## 四、跑通第一个完整流程

1. 在 \`App.vue\` 里引入子组件
2. 通过 \`props\` 把标题传进去
3. 子组件点击按钮后通过 \`emit\` 通知父组件
4. 父组件监听事件，弹出一条提示

到这里，你已经完成了「创建项目 → 拆组件 → 通信」的完整闭环。写的第一行代码，往往是坚持写作最大的动力。

## 小结

- Vite 让 Vue 项目初始化变得飞快
- 掌握 \`props\` 与 \`emit\`，就能应对大部分组件通信场景
- 下一期我们聊聊 **CSS Grid**，把布局这块硬骨头啃下来

欢迎在评论区留下你的问题，我们下期见。
`
  },
  {
    id: 2,
    title: 'CSS Grid 布局实战：10 个常用场景',
    category: '前端',
    date: '2026-06-28',
    readTime: '6 分钟',
    gradient: 2,
    summary: '一篇文章吃透 Grid，搞定 90% 的页面布局需求'
  },
  {
    id: 3,
    title: '我用 AI 写代码的 3 个月：效率翻倍还是翻车？',
    category: 'AI',
    date: '2026-06-05',
    readTime: '10 分钟',
    gradient: 3,
    summary: '真实体验复盘：哪些场景真香，哪些坑别踩'
  },
  {
    id: 4,
    title: 'Git 分支管理最佳实践',
    category: '工具',
    date: '2026-05-20',
    readTime: '7 分钟',
    gradient: 4,
    summary: '分支命名、合并策略与冲突处理，团队协作必备'
  },
  {
    id: 5,
    title: 'Vue 3 组合式 API 入门指南',
    category: '前端',
    date: '2026-05-02',
    readTime: '9 分钟',
    gradient: 5,
    summary: 'ref、reactive、computed 一次讲清'
  },
  {
    id: 6,
    title: '10 个提升开发效率的 VS Code 插件',
    category: '工具',
    date: '2026-04-15',
    readTime: '5 分钟',
    gradient: 6,
    summary: '装了这些插件，写代码速度翻倍'
  }
];

const categories = ['全部', '前端', 'AI', '工具'];

// 热门文章 TOP5：以数字对应文章 id，顺序为 ③②④⑤①
const hotIds = [3, 2, 4, 5, 1];

const tags = ['Vue', 'React', 'CSS', 'JavaScript', 'Git', 'AI', 'VS Code', 'Node.js', 'TypeScript', '效率工具'];

// ===== 主题状态 =====
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// ===== Vue 应用 =====
const { createApp, ref, computed } = Vue;

const app = createApp({
  setup() {
    const activeCategory = ref('全部');
    const currentPost = ref(null);
    const isDark = ref(savedTheme === 'dark');

    // 按分类筛选文章
    const filteredArticles = computed(() => {
      if (activeCategory.value === '全部') return posts;
      return posts.filter((p) => p.category === activeCategory.value);
    });

    // 热门文章列表
    const hotPosts = computed(() => hotIds.map((id) => posts.find((p) => p.id === id)));

    // 用 marked.js 把 Markdown 渲染成 HTML
    const renderedContent = computed(() => {
      if (!currentPost.value || !currentPost.value.content) return '';
      return marked.parse(currentPost.value.content);
    });

    const openPost = (post) => {
      if (!post.content) return;
      currentPost.value = post;
      document.body.style.overflow = 'hidden';
    };

    const closePost = () => {
      currentPost.value = null;
      document.body.style.overflow = '';
    };

    const toggleTheme = () => {
      isDark.value = !isDark.value;
      const theme = isDark.value ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    };

    return {
      posts,
      categories,
      tags,
      filteredArticles,
      hotPosts,
      activeCategory,
      currentPost,
      renderedContent,
      isDark,
      openPost,
      closePost,
      toggleTheme
    };
  }
});

app.mount('#app');