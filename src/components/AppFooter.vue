<script setup lang="ts">
</script>

<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-brand">petjoy</div>
      <div class="footer-links">
        <RouterLink to="/home">首页</RouterLink>
        <RouterLink to="/appointment">服务预约</RouterLink>
        <RouterLink to="/guide">养宠指南</RouterLink>
        <RouterLink to="/favorite">我的收藏</RouterLink>
      </div>
      <p>宠爱生活馆，用清爽的页面承载日常养宠服务。</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: 40px;
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
}

.footer-container {
  width: min(100% - 48px, var(--content-width));
  margin: 0 auto;
  padding: 34px 0;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 28px;
  align-items: center;
}

.footer-brand {
  font-size: 30px;
  font-weight: 900;
  letter-spacing: 0;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 24px;
  font-size: 14px;
  font-weight: 700;
}

.footer-links a:hover {
  color: hsl(var(--accent));
}

.app-footer p {
  font-size: 13px;
  opacity: 0.85;
  text-align: right;
}

@media (max-width: 860px) {
  .footer-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-links {
    flex-wrap: wrap;
  }

  .app-footer p {
    text-align: center;
  }
}
</style>
