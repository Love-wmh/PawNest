# 项目开发规范

## 技术栈

- **框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **路由**: Vue Router 4
- **状态管理**: Pinia
- **UI 组件库**: Element Plus
- **包管理器**: pnpm

## 包管理器

本项目使用 **pnpm** 作为包管理器，请确保使用 pnpm 进行依赖管理：

```bash
# 安装依赖
pnpm install

# 添加依赖
pnpm add <package-name>

# 添加开发依赖
pnpm add -D <package-name>

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview
```

## 项目结构

```
src/
├── main.ts              # 项目入口文件
├── App.vue              # 根组件
├── assets/              # 静态资源
│   ├── base.css         # 基础样式
│   └── pet-theme.css    # 主题样式
├── router/              # 路由配置
│   └── index.ts
├── stores/              # Pinia 状态管理
│   ├── petStore.ts
│   └── appointmentStore.ts
├── directives/          # 自定义指令
│   └── highlight.ts
├── components/          # 公共组件
│   ├── AppHeader.vue
│   ├── AppFooter.vue
│   ├── PetCard.vue
│   ├── ServiceCard.vue
│   ├── BaseSection.vue
│   ├── FavoriteButton.vue
│   └── AppointmentForm.vue
└── views/               # 页面组件
    ├── HomeView.vue
    ├── PetDetailView.vue
    ├── AppointmentView.vue
    ├── GuideView.vue
    └── guide/
        ├── CareGuideView.vue
        └── FoodGuideView.vue
```

## 代码规范

### Vue 组件

- 使用 `<script setup lang="ts">` 语法
- 使用 Composition API
- 组件文件名使用 PascalCase 命名

### TypeScript

- 为 props、emit、响应式数据定义类型
- 使用 interface 定义对象类型
- 避免使用 any，尽量使用具体类型

### 样式

- 使用 CSS 变量定义主题色
- 组件样式使用 scoped
- 响应式布局使用媒体查询

## 开发命令

```bash
# 启动开发服务器
pnpm dev

# 类型检查
pnpm type-check

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview
```

## 注意事项

1. 所有代码文件禁止使用 HTML 实体转义字符（如 `&gt;`、`&lt;`、`&amp;` 等）
2. 使用 pnpm 进行包管理，不要使用 npm 或 yarn
3. 提交前确保代码可以通过类型检查
