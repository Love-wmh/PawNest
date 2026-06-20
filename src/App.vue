<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { provide } from 'vue'

// 提供全局配置
provide('siteConfig', {
  siteName: '宠爱生活馆',
  theme: {
    primaryColor: '#2F8F6B',
    accentColor: '#F5A524'
  }
})
</script>

<template>
  <div class="app-wrapper">
    <AppHeader />
    <main class="main-content">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>

<style>
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>
