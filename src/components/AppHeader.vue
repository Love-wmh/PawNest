<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { usePetStore } from '@/stores/petStore'

const petStore = usePetStore()
const route = useRoute()

const isActive = (path: string) => {
  if (path === '/home') return route.path === '/' || route.path === '/home'
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="app-header">
    <div class="header-container">
      <RouterLink to="/home" class="logo">
        <span class="logo-icon">🐾</span>
        <span class="logo-text">宠爱生活馆</span>
      </RouterLink>
      <nav class="nav-menu">
        <RouterLink to="/home" :class="{ active: isActive('/home') }">首页</RouterLink>
        <RouterLink to="/appointment" :class="{ active: isActive('/appointment') }">
          服务预约
        </RouterLink>
        <RouterLink to="/guide" :class="{ active: isActive('/guide') }">养宠指南</RouterLink>
        <RouterLink to="/home" class="favorite-link">
          收藏 <el-badge :value="petStore.favoriteCount" :hidden="petStore.favoriteCount === 0" />
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: hsl(var(--card));
  border-bottom: 1px solid hsl(var(--border));
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.header-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 64px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: hsl(var(--primary));
  font-size: 20px;
  font-weight: 700;
  transition: opacity 0.2s;
}
.logo:hover {
  opacity: 0.8;
}
.logo-icon {
  font-size: 28px;
}
.nav-menu {
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-menu a {
  text-decoration: none;
  color: hsl(var(--muted-foreground));
  padding: 8px 16px;
  border-radius: calc(var(--radius) - 2px);
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  position: relative;
}
.nav-menu a:hover {
  color: hsl(var(--foreground));
  background: hsl(var(--accent));
}
.nav-menu a.active {
  color: hsl(var(--primary));
  background: hsl(var(--primary) / 0.1);
  font-weight: 600;
}
.favorite-link {
  display: flex;
  align-items: center;
  gap: 4px;
}
@media (max-width: 768px) {
  .header-container {
    padding: 0 16px;
  }
  .nav-menu {
    gap: 2px;
  }
  .nav-menu a {
    padding: 6px 10px;
    font-size: 13px;
  }
  .logo-text {
    font-size: 16px;
  }
}
</style>
