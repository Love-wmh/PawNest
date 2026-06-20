<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const isActive = (path: string) => {
  return route.path.endsWith(path)
}
</script>

<template>
  <div class="guide-view">
    <div class="guide-container">
      <!-- 左侧导航 -->
      <aside class="guide-sidebar">
        <div class="sidebar-title">知识分类</div>
        <nav class="guide-nav">
          <RouterLink to="/guide/care" :class="{ active: isActive('/care') }">
            <span class="nav-label">护理指南</span>
            <span class="nav-desc">日常护理 · 健康监测 · 应急处理</span>
          </RouterLink>
          <RouterLink to="/guide/food" :class="{ active: isActive('/food') }">
            <span class="nav-label">饮食建议</span>
            <span class="nav-desc">营养搭配 · 喂食方案 · 食材选择</span>
          </RouterLink>
        </nav>
      </aside>

      <!-- 右侧内容 -->
      <main class="guide-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.guide-view {
  padding: 40px 24px 64px;
  max-width: 1200px;
  margin: 0 auto;
}

.guide-header {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid hsl(var(--border));
}
.guide-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: hsl(var(--foreground));
  margin-bottom: 8px;
  letter-spacing: -0.01em;
}
.guide-header p {
  font-size: 15px;
  color: hsl(var(--muted-foreground));
  line-height: 1.6;
  max-width: 720px;
}

.guide-container {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 40px;
  align-items: start;
}

/* 左侧导航 */
.guide-sidebar {
  position: sticky;
  top: 88px;
}
.sidebar-title {
  font-size: 13px;
  font-weight: 600;
  color: hsl(var(--muted-foreground));
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 12px;
  padding: 0 12px;
}
.guide-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 24px;
}
.guide-nav a {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border-radius: 8px;
  text-decoration: none;
  color: hsl(var(--muted-foreground));
  font-size: 14px;
  border-left: 2px solid transparent;
  transition: all 0.15s;
}
.guide-nav a:hover {
  background: hsl(var(--accent) / 0.5);
  color: hsl(var(--foreground));
}
.guide-nav a.active {
  background: hsl(var(--accent) / 0.6);
  color: hsl(var(--foreground));
  border-left-color: hsl(var(--primary));
  font-weight: 600;
}
.nav-label {
  font-size: 15px;
  font-weight: 600;
  color: inherit;
}
.nav-desc {
  font-size: 12px;
  color: hsl(var(--muted-foreground));
  font-weight: 400;
}

/* 侧边提示 */
.sidebar-tip {
  background: hsl(var(--accent) / 0.4);
  border-radius: 8px;
  padding: 14px 16px;
}
.tip-label {
  font-size: 13px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 6px;
}
.sidebar-tip p {
  font-size: 12px;
  line-height: 1.6;
  color: hsl(var(--muted-foreground));
  margin: 0;
}

/* 右侧内容 */
.guide-content {
  min-height: 400px;
}

@media (max-width: 768px) {
  .guide-view {
    padding: 24px 16px 48px;
  }
  .guide-container {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .guide-sidebar {
    position: static;
  }
  .guide-nav {
    flex-direction: row;
  }
  .guide-nav a {
    flex: 1;
  }
}
</style>
