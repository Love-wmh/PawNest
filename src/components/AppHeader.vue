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
  background: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 100;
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
  color: var(--color-primary);
  font-size: 20px;
  font-weight: 700;
}
.logo-icon {
  font-size: 28px;
}
.nav-menu {
  display: flex;
  align-items: center;
  gap: 8px;
}
.nav-menu a {
  text-decoration: none;
  color: var(--color-text);
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 15px;
  transition: all 0.25s;
  position: relative;
}
.nav-menu a:hover {
  color: var(--color-primary);
  background: rgba(47, 143, 107, 0.06);
}
.nav-menu a.active {
  color: var(--color-primary);
  background: rgba(47, 143, 107, 0.1);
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
