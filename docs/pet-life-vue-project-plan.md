# 《Web前端框架技术》期末项目实现方案

## 一、项目基本信息

项目题目：制作宠物生活类页面

项目名称建议：宠爱生活馆 PetLife

技术栈：Vue 3、TypeScript、Vite、Vue Router、Pinia、Element Plus、CSS3

包管理器：pnpm

提交形式：将完整项目代码与项目手册一起打包为压缩包提交。

压缩包命名格式：

```text
Web前端框架技术期末_姓名_班级_学号
```

示例：

```text
Web前端框架技术期末_张三_29级软件技术10班_1234567890
```

提交截止时间：2026年07月05日22:00。

## 二、作业要求解读

本次期末项目抽取题目为“制作宠物生活类页面”，要求必须使用 Vue 框架技术完成。页面层面需要搭配路由显示至少 2 个不同页面，代码逻辑清晰，交互功能完整，页面美观大方。同时，需要根据最终完成的项目认真填写《Web前端框架技术》项目手册，并将项目源码与手册一起放入压缩包提交。

评分重点包括：

| 指标 | 分值 | 本项目对应实现 |
| --- | ---: | --- |
| 学习态度 | 10 | 按时提交、压缩包命名规范、内容完整 |
| Vue3 响应式系统与组合式 API | 20 | 使用 `ref`、`reactive`、`computed`、`watch` 管理页面状态 |
| 组件化开发与组件通信 | 20 | 拆分页面组件，使用 `props`、`emit`、`v-model`、`provide/inject` |
| Vue Router 路由管理 | 20 | 至少 2 个页面，加入嵌套路由、动态路由、路由守卫、懒加载 |
| Pinia/Vuex 全局状态管理 | 20 | 使用 Pinia 管理宠物收藏、预约、用户偏好等跨组件状态 |
| Vue 高级特性与工程化规范 | 10 | 使用插槽、自定义指令、异步组件、生命周期钩子、Element Plus |

## 三、项目主题与网站概述

本项目拟实现一个“宠爱生活馆 PetLife”宠物生活类网站。网站面向养宠用户，提供宠物生活知识、宠物用品展示、宠物服务预约、宠物详情查看、收藏管理等功能。

网站目标是帮助用户快速了解宠物日常护理、饮食建议、洗护服务和热门宠物用品，并通过清晰的页面导航与交互提升用户体验。

网站核心内容包括：

| 模块 | 内容说明 |
| --- | --- |
| 首页/宠物生活页 | 展示宠物生活主题 Banner、服务分类、热门宠物用品、养宠知识卡片 |
| 宠物详情页 | 根据动态路由展示不同宠物或服务详情 |
| 预约服务页 | 提供宠物洗护、美容、健康咨询等服务预约表单 |
| 收藏/偏好状态 | 用户可收藏宠物用品或服务，跨页面同步显示 |
| 项目说明页 | 展示项目功能、技术亮点，可作为嵌套路由子页面 |

根据作业最低要求，必须完成 2 个不同页面。建议实际完成 3 到 4 个页面，以更好展示路由与状态管理能力。

## 四、页面设计方案

### 4.1 页面一：宠物生活首页

路由路径：

```text
/
/home
```

页面功能：

| 功能 | 说明 | 技术点 |
| --- | --- | --- |
| 顶部导航栏 | 显示网站名称、页面入口、收藏数量 | Vue Router、Pinia getter |
| 首页 Banner | 展示宠物生活主题宣传语和行动按钮 | 组件化、CSS 动画 |
| 服务分类 | 洗护、美容、寄养、健康咨询等分类 | `v-for` 渲染 |
| 热门用品 | 展示宠物粮、玩具、窝垫、牵引绳等 | `computed` 过滤热门数据 |
| 收藏按钮 | 点击收藏或取消收藏 | Pinia actions、组件事件 |
| 搜索筛选 | 根据关键词筛选用品/服务 | `ref`、`computed`、`watch` |

首页交互细节：

用户输入关键词时，页面实时筛选宠物用品和服务；点击收藏按钮后，收藏状态立即变化，导航栏收藏数量同步更新；点击某个宠物或服务卡片时，跳转到详情页面。

### 4.2 页面二：宠物详情页

路由路径：

```text
/pet/:id
```

页面功能：

| 功能 | 说明 | 技术点 |
| --- | --- | --- |
| 动态详情 | 根据 `id` 展示不同宠物/用品/服务详情 | 动态路由、`useRoute` |
| 详情信息 | 展示图片、名称、标签、价格或护理建议 | 响应式数据 |
| 推荐列表 | 展示相关宠物服务或用品 | `computed` |
| 收藏操作 | 详情页可收藏或取消收藏 | Pinia 全局状态 |
| 返回首页 | 提供返回按钮 | `useRouter` 编程式导航 |

动态路由示例：

```js
{
  path: '/pet/:id',
  name: 'PetDetail',
  component: () => import('@/views/PetDetailView.vue'),
  meta: {
    title: '宠物详情'
  }
}
```

> 注：项目使用 TypeScript，实际文件为 `.ts` 和 `.vue`（`<script setup lang="ts">`）。

### 4.3 页面三：宠物服务预约页

路由路径：

```text
/appointment
```

页面功能：

| 功能 | 说明 | 技术点 |
| --- | --- | --- |
| 服务预约表单 | 填写宠物昵称、种类、服务类型、预约时间、联系电话 | `reactive`、`v-model` |
| 表单校验 | 必填项校验、手机号格式校验 | `watch`、自定义方法 |
| 提交预约 | 提交后写入 Pinia 预约列表 | Pinia action |
| 预约结果提示 | 使用 Element Plus Message 或 Alert | Element Plus |
| 预约记录 | 展示已经提交的预约信息 | Pinia state、组件渲染 |

表单字段建议：

| 字段 | 类型 | 校验要求 |
| --- | --- | --- |
| 宠物昵称 | 文本框 | 必填 |
| 宠物类型 | 下拉框 | 猫、狗、兔子、仓鼠、其他 |
| 服务类型 | 单选或下拉框 | 洗护、美容、寄养、健康咨询 |
| 预约日期 | 日期选择器 | 必填 |
| 联系电话 | 文本框 | 必填，11 位手机号 |
| 备注 | 多行文本 | 可选 |

### 4.4 页面四：关于项目/养宠指南页

路由路径：

```text
/guide
/guide/care
/guide/food
```

页面功能：

| 功能 | 说明 | 技术点 |
| --- | --- | --- |
| 嵌套路由 | 养宠护理、饮食建议两个子页面 | Vue Router 嵌套路由 |
| 指南卡片 | 展示养宠小知识 | 插槽组件 |
| 页面懒加载 | 子页面按需加载 | 路由懒加载 |

该页面不是最低要求必须项，但建议实现。它能明显体现 Vue Router 的嵌套路由与懒加载能力，有利于匹配评分表中的路由管理要求。

## 五、推荐项目目录结构

建议使用 Vite 创建 Vue3 项目，目录结构如下：

```text
pet-life-vue/
├─ index.html
├─ package.json
├─ vite.config.ts
├─ tsconfig.json
├─ tsconfig.app.json
├─ tsconfig.node.json
├─ README.md
├─ docs/
│  └─ pet-life-vue-project-plan.md
├─ public/
│  └─ images/
├─ src/
│  ├─ main.ts
│  ├─ App.vue
│  ├─ assets/
│  │  ├─ base.css
│  │  └─ pet-theme.css
│  ├─ router/
│  │  └─ index.ts
│  ├─ stores/
│  │  ├─ petStore.ts
│  │  └─ appointmentStore.ts
│  ├─ directives/
│  │  └─ highlight.ts
│  ├─ components/
│  │  ├─ AppHeader.vue
│  │  ├─ AppFooter.vue
│  │  ├─ PetCard.vue
│  │  ├─ ServiceCard.vue
│  │  ├─ BaseSection.vue
│  │  ├─ FavoriteButton.vue
│  │  └─ AppointmentForm.vue
│  └─ views/
│     ├─ HomeView.vue
│     ├─ PetDetailView.vue
│     ├─ AppointmentView.vue
│     ├─ GuideView.vue
│     └─ guide/
│        ├─ CareGuideView.vue
│        └─ FoodGuideView.vue
```

项目手册中“前端代码目录结构说明”可以根据上述目录截图或粘贴整理。

## 六、源码文件作用说明

项目手册中的“表 3-1 源码文件说明”可参考下表填写：

| 序号 | 所属文件夹 | 文件名 | 文件作用说明 |
| ---: | --- | --- | --- |
| 1 | `src` | `main.js` | 项目入口文件，创建 Vue 应用，注册 Pinia、Router、Element Plus 和自定义指令 |
| 2 | `src` | `App.vue` | 根组件，包含整体页面布局和路由出口 |
| 3 | `src/router` | `index.js` | 配置项目路由，包括首页、详情页、预约页、指南页、动态路由、嵌套路由和路由守卫 |
| 4 | `src/stores` | `petStore.js` | 管理宠物数据、服务数据、收藏列表和筛选状态 |
| 5 | `src/stores` | `appointmentStore.js` | 管理用户提交的宠物服务预约记录 |
| 6 | `src/components` | `AppHeader.vue` | 顶部导航组件，展示网站名称、菜单和收藏数量 |
| 7 | `src/components` | `PetCard.vue` | 宠物或用品卡片组件，通过 props 接收数据，通过 emit 触发详情跳转或收藏 |
| 8 | `src/components` | `FavoriteButton.vue` | 收藏按钮组件，通过 v-model 或 emit 同步收藏状态 |
| 9 | `src/components` | `AppointmentForm.vue` | 预约表单组件，实现表单输入、校验和提交 |
| 10 | `src/components` | `BaseSection.vue` | 通用分区组件，通过插槽展示标题、说明和内容 |
| 11 | `src/views` | `HomeView.vue` | 宠物生活首页，展示 Banner、服务分类、热门用品和搜索筛选 |
| 12 | `src/views` | `PetDetailView.vue` | 详情页面，通过动态路由参数展示对应宠物、用品或服务信息 |
| 13 | `src/views` | `AppointmentView.vue` | 宠物服务预约页面，展示预约表单和预约记录 |
| 14 | `src/views` | `GuideView.vue` | 养宠指南父级页面，包含子路由出口 |
| 15 | `src/views/guide` | `CareGuideView.vue` | 宠物护理指南子页面 |
| 16 | `src/views/guide` | `FoodGuideView.vue` | 宠物饮食建议子页面 |
| 17 | `src/directives` | `highlight.js` | 自定义高亮指令，用于突出显示热门服务或推荐标签 |
| 18 | `src/assets` | `pet-theme.css` | 项目主题样式文件，定义颜色、卡片、按钮、响应式布局等 |

## 七、Vue3 核心技术实现方案

### 7.1 响应式系统与组合式 API

首页搜索功能：

| API | 使用场景 |
| --- | --- |
| `ref` | 保存搜索关键词、当前选中分类 |
| `reactive` | 保存预约表单对象 |
| `computed` | 根据搜索词和分类计算过滤后的宠物服务/用品列表 |
| `watch` | 监听手机号、预约日期或搜索关键词变化，进行提示或校验 |
| `onMounted` | 页面加载时初始化数据、读取本地收藏 |

实现思路：

```js
const keyword = ref('')
const activeCategory = ref('all')

const filteredPets = computed(() => {
  return petStore.items.filter(item => {
    const matchKeyword = item.name.includes(keyword.value)
    const matchCategory = activeCategory.value === 'all' || item.category === activeCategory.value
    return matchKeyword && matchCategory
  })
})

watch(keyword, value => {
  console.log('当前搜索关键词：', value)
})
```

### 7.2 组件化开发与组件通信

组件拆分原则：

| 组件 | 设计目的 |
| --- | --- |
| `AppHeader` | 统一导航，避免每个页面重复写导航代码 |
| `PetCard` | 复用宠物/用品卡片结构 |
| `ServiceCard` | 复用宠物服务展示结构 |
| `FavoriteButton` | 独立封装收藏交互 |
| `AppointmentForm` | 独立封装预约表单逻辑 |
| `BaseSection` | 使用插槽封装页面分区 |

通信方式设计：

| 通信方式 | 应用场景 |
| --- | --- |
| `props` | 父组件向 `PetCard` 传递宠物数据 |
| `emit` | 子组件点击收藏或详情按钮时通知父组件 |
| `v-model` | 父组件与 `FavoriteButton` 或表单输入组件同步状态 |
| `provide/inject` | 根组件向深层组件提供主题色、网站配置等 |
| Pinia | 收藏列表、预约记录等跨页面共享数据 |

### 7.3 Vue Router 路由管理

建议路由表：

| 路径 | 页面 | 路由能力 |
| --- | --- | --- |
| `/` | 重定向到 `/home` | 重定向 |
| `/home` | `HomeView.vue` | 基础路由 |
| `/pet/:id` | `PetDetailView.vue` | 动态路由 |
| `/appointment` | `AppointmentView.vue` | 基础路由、路由守卫 |
| `/guide` | `GuideView.vue` | 父路由 |
| `/guide/care` | `CareGuideView.vue` | 嵌套路由 |
| `/guide/food` | `FoodGuideView.vue` | 嵌套路由 |

路由守卫设计：

进入 `/appointment` 页面前，检查用户是否已经浏览过首页或选择过服务。如果没有，可以允许进入但给出提示；也可以通过路由守卫设置页面标题。

```js
router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 宠爱生活馆` : '宠爱生活馆'
  next()
})
```

路由懒加载设计：

```js
const HomeView = () => import('@/views/HomeView.vue')
const PetDetailView = () => import('@/views/PetDetailView.vue')
const AppointmentView = () => import('@/views/AppointmentView.vue')
```

### 7.4 Pinia 全局状态管理

`petStore` 设计：

| 类型 | 内容 |
| --- | --- |
| state | 宠物用品列表、服务列表、收藏 ID 列表、当前分类 |
| getters | 收藏数量、热门推荐列表、是否已收藏 |
| actions | 切换收藏、设置分类、根据 ID 查询详情 |

`appointmentStore` 设计：

| 类型 | 内容 |
| --- | --- |
| state | 预约记录列表 |
| getters | 预约总数、最近一次预约 |
| actions | 添加预约、删除预约、清空预约 |

### 7.5 Vue 高级特性与工程化规范

建议加入以下高级特性：

| 高级特性 | 实现位置 | 说明 |
| --- | --- | --- |
| 插槽 | `BaseSection.vue` | 父组件自定义标题区和内容区 |
| 自定义指令 | `v-highlight` | 高亮热门标签或推荐项目 |
| 异步组件 | 指南页或预约记录组件 | 提升工程化表现 |
| 生命周期钩子 | 页面加载、详情加载 | 使用 `onMounted` 初始化页面 |
| Element Plus | 表单、按钮、消息提示、日期选择器 | 提升页面美观度与交互完整性 |

## 八、页面视觉设计方案

整体风格建议：温暖、清新、生活化。避免过于单调的白底页面，可使用浅奶油色背景、绿色或橙色作为强调色，配合圆角卡片和宠物插画。

推荐配色：

| 用途 | 色值 | 说明 |
| --- | --- | --- |
| 页面背景 | `#FFF8EC` | 温暖奶油色 |
| 主色 | `#2F8F6B` | 清新绿色，代表健康生活 |
| 强调色 | `#F5A524` | 活泼橙色，用于按钮和标签 |
| 文本主色 | `#24332E` | 深绿色黑，保证可读性 |
| 卡片背景 | `#FFFFFF` | 白色卡片，突出内容 |
| 辅助边框 | `#EADFCB` | 柔和分割线 |

布局建议：

| 区域 | 设计建议 |
| --- | --- |
| 顶部导航 | 固定或普通顶部导航，左侧网站名称，右侧路由菜单 |
| Banner | 大标题、说明文字、按钮、宠物插画或渐变背景 |
| 内容区 | 使用卡片网格布局，桌面端 3 到 4 列，移动端 1 列 |
| 表单页 | 左侧说明卡片，右侧预约表单，移动端上下排列 |
| 详情页 | 图片与详情信息左右布局，移动端上下布局 |

响应式要求：

| 屏幕 | 布局 |
| --- | --- |
| 桌面端 | 宽屏容器、卡片多列展示 |
| 平板端 | 卡片两列展示 |
| 手机端 | 单列布局、导航菜单紧凑显示 |

## 九、核心数据设计

宠物用品/服务数据示例：

```js
const petItems = [
  {
    id: 1,
    name: '幼猫营养粮',
    category: 'food',
    type: '用品',
    price: 89,
    tags: ['营养', '幼猫', '热销'],
    image: '/images/cat-food.jpg',
    description: '适合幼猫成长阶段的高蛋白营养粮。'
  },
  {
    id: 2,
    name: '宠物精致洗护',
    category: 'service',
    type: '服务',
    price: 68,
    tags: ['洗护', '预约', '推荐'],
    image: '/images/pet-bath.jpg',
    description: '提供基础清洁、毛发护理和耳部清洁服务。'
  }
]
```

预约数据示例：

```js
const appointment = {
  petName: '团子',
  petType: '猫',
  serviceType: '宠物洗护',
  date: '2026-07-01',
  phone: '13800138000',
  remark: '胆子比较小，请温柔一点'
}
```

## 十、开发步骤安排

### 第一步：项目初始化

使用 Vite 创建 Vue3 项目：

```bash
npm create vite@latest pet-life-vue -- --template vue
cd pet-life-vue
npm install
```

安装依赖：

```bash
npm install vue-router pinia element-plus
```

启动项目：

```bash
npm run dev
```

### 第二步：搭建基础工程结构

需要完成：

| 任务 | 说明 |
| --- | --- |
| 清理默认页面 | 删除 Vite 默认示例内容 |
| 创建 `router` | 配置首页、详情页、预约页、指南页 |
| 创建 `stores` | 配置 Pinia 宠物数据与预约数据 |
| 创建 `components` | 拆分公共组件 |
| 创建 `views` | 编写不同页面 |
| 创建 `assets` | 编写全局样式和主题样式 |

### 第三步：实现首页

首页开发顺序：

1. 编写 `AppHeader` 导航组件。
2. 编写首页 Banner 区域。
3. 编写宠物服务分类区。
4. 编写 `PetCard` 卡片组件。
5. 使用 Pinia 数据渲染热门用品和服务。
6. 添加搜索框与分类筛选。
7. 添加收藏交互，并在导航栏展示收藏数量。

### 第四步：实现详情页

详情页开发顺序：

1. 配置 `/pet/:id` 动态路由。
2. 在页面中通过 `useRoute()` 获取 `id`。
3. 调用 Pinia action 或 getter 查询对应数据。
4. 展示详情信息和相关推荐。
5. 添加收藏按钮和返回按钮。
6. 处理不存在的 `id`，展示友好提示。

### 第五步：实现预约页

预约页开发顺序：

1. 创建 `AppointmentForm` 组件。
2. 使用 `reactive` 管理表单数据。
3. 使用 `v-model` 绑定输入框、选择器、日期选择器。
4. 使用 `watch` 或表单方法进行校验。
5. 提交后调用 Pinia action 保存预约记录。
6. 使用 Element Plus 显示提交成功提示。
7. 在页面下方展示预约记录列表。

### 第六步：实现指南页和高级特性

建议完成：

1. 创建 `GuideView` 父页面。
2. 创建 `CareGuideView` 和 `FoodGuideView` 子页面。
3. 配置嵌套路由。
4. 使用 `BaseSection` 插槽组件展示指南内容。
5. 注册 `v-highlight` 自定义指令。
6. 使用异步组件或路由懒加载。

### 第七步：美化与响应式适配

重点检查：

| 项目 | 检查标准 |
| --- | --- |
| 页面配色 | 统一、温暖、美观 |
| 卡片间距 | 不拥挤，布局清晰 |
| 按钮状态 | hover、active 有反馈 |
| 表单体验 | 校验提示清楚 |
| 移动端 | 页面不横向溢出 |
| 图片 | 尺寸统一，不变形 |

### 第八步：项目手册整理

根据最终项目截图和源码填写手册：

| 手册章节 | 填写内容 |
| --- | --- |
| 1 网站概述 | 写明宠物生活类网站目标、功能和内容 |
| 2 前端代码目录结构说明 | 放入项目目录结构截图 |
| 3 前端代码文件说明 | 按源码文件说明表填写 |
| 4 最终效果及源码呈现 | 放首页、详情页、预约页截图和关键源码 |
| 5 其他源码说明 | 放路由、Pinia、组件通信等源码 |
| 6 结论 | 总结实现效果和学习收获 |

## 十一、项目手册内容建议

### 11.1 网站概述参考文字

本网页是一个宠物生活类网页，名称为“宠爱生活馆 PetLife”。网页主要面向养宠用户，目的是为用户提供宠物用品浏览、宠物服务预约、养宠知识查看和宠物详情了解等功能。网页中包含宠物生活首页、宠物详情页面、宠物服务预约页面和养宠指南页面。用户可以在首页浏览热门宠物用品和服务，通过搜索和分类筛选快速找到需要的内容，也可以点击卡片进入详情页查看具体介绍。用户还可以在预约页面填写宠物信息并提交洗护、美容、寄养或健康咨询等服务预约。

本项目使用 Vue3 框架开发，结合 Vue Router 实现多页面路由切换，结合 Pinia 实现收藏和预约记录的全局状态管理，并使用组合式 API 完成响应式数据管理。页面整体风格温暖清新，交互逻辑完整，能够满足宠物生活类网页的基本使用需求。

### 11.2 最终效果截图建议

手册中建议至少放入以下截图：

| 截图名称 | 对应页面 |
| --- | --- |
| 图 4-1 宠物生活首页展示效果 | 首页 Banner、分类、热门卡片 |
| 图 4-2 宠物详情展示效果 | 动态路由详情页 |
| 图 4-3 宠物服务预约效果 | 表单和预约记录 |
| 图 4-4 养宠指南展示效果 | 嵌套路由子页面 |

### 11.3 路由源码说明参考表

| 序号 | 所属文件夹 | 文件名 | 文件作用说明 |
| ---: | --- | --- | --- |
| 1 | `src/router` | `index.js` | 配置 Vue Router，包含首页、宠物详情页、预约页、养宠指南页 |
| 2 | `src/views` | `HomeView.vue` | 首页路由组件，展示宠物生活内容 |
| 3 | `src/views` | `PetDetailView.vue` | 动态路由详情组件，根据路由参数显示不同内容 |
| 4 | `src/views` | `AppointmentView.vue` | 预约页面组件，提供表单填写和记录展示 |
| 5 | `src/views` | `GuideView.vue` | 指南父级路由组件，内部包含子路由出口 |

## 十二、测试与验收清单

提交前建议逐项检查：

| 检查项 | 是否完成 |
| --- | --- |
| 使用 Vue3 框架开发 | 待检查 |
| 至少有 2 个不同页面 | 待检查 |
| 页面之间可以通过路由跳转 | 待检查 |
| 有动态路由 `/pet/:id` | 待检查 |
| 有嵌套路由或路由懒加载 | 待检查 |
| 使用 Pinia 管理全局状态 | 待检查 |
| 使用 `ref`、`reactive`、`computed`、`watch` | 待检查 |
| 至少拆分 5 个以上组件 | 待检查 |
| 使用 `props` 和 `emit` 进行组件通信 | 待检查 |
| 使用 `v-model` 完成表单双向绑定 | 待检查 |
| 使用插槽或自定义指令等高级特性 | 待检查 |
| 页面美观，布局清晰 | 待检查 |
| 手机端显示正常 | 待检查 |
| 项目手册内容完整 | 待检查 |
| 压缩包命名符合要求 | 待检查 |
| 压缩包内包含项目源码和项目手册 | 待检查 |

## 十三、提交材料清单

最终压缩包内建议包含：

```text
Web前端框架技术期末_姓名_班级_学号.zip
├─ pet-life-vue/
│  ├─ src/
│  ├─ public/
│  ├─ package.json
│  ├─ vite.config.js
│  └─ README.md
└─ 学号+姓名+《Web前端框架技术》项目手册.docx
```

注意事项：

1. 如果压缩包体积过大，可以删除 `node_modules` 后再压缩。
2. 删除 `node_modules` 后，必须保留 `package.json` 和 `package-lock.json`，方便老师安装依赖。
3. 项目手册文件名必须按要求改成“学号+姓名+《Web前端框架技术》项目手册.docx”。
4. 不要只提交截图或手册，必须包含完整项目源码。
5. 提交前运行一次项目，确认页面可以正常打开。

## 十四、建议最终功能完成度

为了更稳妥地拿到较高分数，建议最终至少完成以下功能：

| 优先级 | 功能 | 原因 |
| --- | --- | --- |
| 必做 | 首页和详情页两个页面 | 满足题目最低页面要求 |
| 必做 | Vue Router 页面跳转 | 满足路由要求 |
| 必做 | 搜索、筛选、收藏、预约至少 3 类交互 | 体现交互完整 |
| 必做 | Pinia 收藏或预约状态管理 | 对应 20 分全局状态管理 |
| 必做 | 项目手册截图和源码说明 | 对应提交要求 |
| 建议 | 动态路由和嵌套路由 | 对应 Vue Router 高分点 |
| 建议 | 插槽、自定义指令、Element Plus | 对应高级特性加分点 |
| 建议 | 响应式布局 | 体现页面美观大方 |

## 十五、结论

本方案围绕“宠物生活类页面”题目，设计了一个基于 Vue3 的“宠爱生活馆 PetLife”网站。项目通过首页、详情页、预约页和指南页展示宠物生活内容，满足至少两个不同页面和路由切换的基本要求。同时，方案中规划了 Vue3 组合式 API、组件化开发、Vue Router、Pinia、插槽、自定义指令、异步组件和 Element Plus 等技术点，能够覆盖期末项目评分表中的主要指标。

按照本方案完成后，项目将具备清晰的代码结构、完整的页面交互、美观的视觉效果和较完整的项目手册材料，可作为《Web前端框架技术》期末项目的实现依据。
