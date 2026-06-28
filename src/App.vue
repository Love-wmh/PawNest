<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { provide } from 'vue'

provide('siteConfig', {
  siteName: '宠爱生活馆',
  theme: {
    primaryColor: '#1f4fc9',
    accentColor: '#ffc414'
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
  background: hsl(var(--background));
}

.main-content {
  flex: 1;
}
</style>
