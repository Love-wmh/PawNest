<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const isActive = (path: string) => {
  return route.path.endsWith(path)
}
</script>

<template>
  <div class="guide-view">
    <div class="guide-header">
      <h1>养宠指南</h1>
      <p>专业的养宠知识，助您更好地照顾爱宠</p>
    </div>

    <div class="guide-container">
      <!-- 左侧导航 -->
      <aside class="guide-sidebar">
        <nav class="guide-nav">
          <RouterLink to="/guide/care" :class="{ active: isActive('/care') }">
            <span class="nav-icon">🏥</span>
            <span>护理指南</span>
          </RouterLink>
          <RouterLink to="/guide/food" :class="{ active: isActive('/food') }">
            <span class="nav-icon">🍖</span>
            <span>饮食建议</span>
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
  padding: 40px 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.guide-header {
  text-align: center;
  margin-bottom: 40px;
}
.guide-header h1 {
  font-size: 36px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 12px;
}
.guide-header p {
  font-size: 16px;
  color: #888;
}

.guide-container {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 32px;
}

/* 左侧导航 */
.guide-sidebar {
  position: sticky;
  top: 100px;
  align-self: start;
}
.guide-nav {
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.guide-nav a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  text-decoration: none;
  color: var(--color-text);
  font-size: 15px;
  font-weight: 500;
  transition: all 0.25s;
}
.guide-nav a:hover {
  background: rgba(47, 143, 107, 0.05);
  color: var(--color-primary);
}
.guide-nav a.active {
  background: var(--color-primary);
  color: #fff;
}
.nav-icon {
  font-size: 20px;
}

/* 右侧内容 */
.guide-content {
  min-height: 400px;
}

@media (max-width: 768px) {
  .guide-container {
    grid-template-columns: 1fr;
  }
  .guide-sidebar {
    position: static;
  }
  .guide-nav {
    flex-direction: row;
  }
}
</style>
