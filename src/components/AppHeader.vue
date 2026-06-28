<script setup lang="ts">
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ref } from 'vue'
import { usePetStore } from '@/stores/petStore'

const petStore = usePetStore()
const route = useRoute()
const router = useRouter()
const searchText = ref('')

const isActive = (path: string) => {
  if (path === '/home') return route.path === '/' || route.path === '/home'
  return route.path.startsWith(path)
}

const submitSearch = () => {
  router.push({ path: '/home', query: searchText.value ? { q: searchText.value } : {} })
}
</script>

<template>
  <header class="site-header">
    <div class="header-main">
      <RouterLink to="/home" class="brand">petjoy</RouterLink>

      <form class="search-box" @submit.prevent="submitSearch">
        <input v-model="searchText" type="search" placeholder="搜索宠物用品、护理或服务" />
        <button type="submit" aria-label="搜索">
          <el-icon><Search /></el-icon>
        </button>
      </form>

      <div class="header-actions">
        <RouterLink to="/appointment" class="pill-link">
          <el-icon><Calendar /></el-icon>
          <span>预约</span>
        </RouterLink>
        <RouterLink to="/favorite" class="pill-link">
          <el-icon><Star /></el-icon>
          <span>收藏 {{ petStore.favoriteCount }}</span>
        </RouterLink>
      </div>
    </div>

    <nav class="category-nav">
      <div class="nav-inner">
        <RouterLink to="/home" :class="{ active: isActive('/home') }">首页</RouterLink>
        <RouterLink to="/home?category=food">食品</RouterLink>
        <RouterLink to="/home?category=toy">玩具</RouterLink>
        <RouterLink to="/home?category=nest">窝垫</RouterLink>
        <RouterLink to="/home?category=accessory">配饰</RouterLink>
        <RouterLink to="/appointment" :class="{ active: isActive('/appointment') }">服务</RouterLink>
        <RouterLink to="/guide" :class="{ active: isActive('/guide') }">养宠指南</RouterLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  box-shadow: 0 4px 18px rgb(11 43 130 / 0.22);
}

.header-main {
  width: min(100% - 48px, var(--content-width));
  height: 72px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 180px minmax(220px, 1fr) auto;
  gap: 28px;
  align-items: center;
}

.brand {
  font-size: 40px;
  line-height: 1;
  font-weight: 900;
  letter-spacing: 0;
  color: white;
}

.search-box {
  height: 48px;
  display: grid;
  grid-template-columns: 1fr 54px;
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

.search-box input {
  width: 100%;
  border: 0;
  outline: 0;
  padding: 0 18px;
  color: hsl(var(--foreground));
  font-size: 15px;
}

.search-box button {
  border: 0;
  background: white;
  color: hsl(var(--primary));
  font-size: 22px;
  cursor: pointer;
}

.header-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.pill-link {
  height: 40px;
  padding: 0 16px;
  border: 2px solid rgb(255 255 255 / 0.7);
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 800;
  color: white;
}

.pill-link:hover {
  background: rgb(255 255 255 / 0.12);
}

.category-nav {
  border-top: 1px solid rgb(255 255 255 / 0.16);
}

.nav-inner {
  width: min(100% - 48px, var(--content-width));
  height: 40px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 34px;
  overflow-x: auto;
}

.nav-inner a {
  white-space: nowrap;
  color: white;
  font-size: 14px;
  font-weight: 800;
  opacity: 0.92;
}

.nav-inner a:hover,
.nav-inner a.active {
  color: hsl(var(--accent));
  opacity: 1;
}

@media (max-width: 960px) {
  .header-main {
    height: auto;
    padding: 14px 0;
    grid-template-columns: 1fr auto;
    gap: 14px;
  }

  .brand {
    font-size: 34px;
  }

  .search-box {
    grid-column: 1 / -1;
    order: 3;
  }
}

@media (max-width: 560px) {
  .header-main,
  .nav-inner {
    width: min(100% - 28px, var(--content-width));
  }

  .header-actions {
    gap: 8px;
  }

  .pill-link {
    padding: 0 10px;
  }

  .pill-link span {
    display: none;
  }
}
</style>
