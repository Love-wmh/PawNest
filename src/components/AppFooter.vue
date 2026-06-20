<script setup lang="ts">
</script>

<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-brand">
        <span class="footer-icon">🐾</span>
        <span>宠爱生活馆 PetLife</span>
      </div>
      <p class="footer-desc">为您的爱宠提供最贴心的生活服务</p>
      <p class="footer-copy">&copy; 2026 宠爱生活馆 - Web前端框架技术期末项目</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  margin-top: 60px;
}
.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
  text-align: center;
}
.footer-brand {
  font-size: 22px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.footer-icon {
  font-size: 28px;
}
.footer-desc {
  margin-top: 12px;
  opacity: 0.85;
  font-size: 14px;
}
.footer-copy {
  margin-top: 20px;
  opacity: 0.6;
  font-size: 12px;
}
</style>
