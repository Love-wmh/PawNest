<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const isActive = (path: string) => route.path.endsWith(path)
</script>

<template>
  <div class="guide-view page-shell">
    <section class="guide-hero">
      <div>
        <span>Education</span>
        <h1>养宠指南</h1>
        <p>把护理、饮食和日常观察整理成清晰的知识页，方便随时查阅。</p>
      </div>
      <img src="https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=520&h=320&fit=crop" alt="养宠指南" />
    </section>

    <div class="guide-container">
      <aside class="guide-sidebar">
        <div class="sidebar-title">知识分类</div>
        <nav class="guide-nav">
          <RouterLink to="/guide/care" :class="{ active: isActive('/care') }">
            <el-icon><FirstAidKit /></el-icon>
            <span>
              <strong>护理指南</strong>
              <small>日常护理、健康监测、应急处理</small>
            </span>
          </RouterLink>
          <RouterLink to="/guide/food" :class="{ active: isActive('/food') }">
            <el-icon><Food /></el-icon>
            <span>
              <strong>饮食建议</strong>
              <small>营养搭配、喂食方案、食材选择</small>
            </span>
          </RouterLink>
        </nav>
      </aside>

      <main class="guide-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.guide-hero {
  min-height: 220px;
  margin-bottom: 24px;
  overflow: hidden;
  border-radius: 16px;
  background: hsl(var(--primary));
  color: white;
  display: grid;
  grid-template-columns: 1fr 360px;
}

.guide-hero div {
  padding: 38px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.guide-hero span {
  color: hsl(var(--accent));
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.guide-hero h1 {
  margin-top: 6px;
  font-size: 38px;
  font-weight: 950;
}

.guide-hero p {
  max-width: 560px;
  margin-top: 10px;
  color: rgb(255 255 255 / 0.86);
  line-height: 1.7;
}

.guide-hero img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.guide-container {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

.guide-sidebar {
  position: sticky;
  top: 132px;
  padding: 18px;
  border: 1px solid hsl(var(--border));
  border-radius: 16px;
  background: white;
  box-shadow: 0 12px 30px rgb(27 54 96 / 0.08);
}

.sidebar-title {
  margin-bottom: 12px;
  color: hsl(var(--muted-foreground));
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.guide-nav {
  display: grid;
  gap: 10px;
}

.guide-nav a {
  padding: 14px;
  border-radius: 14px;
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  display: flex;
  gap: 12px;
  align-items: center;
  transition: background 0.18s ease, color 0.18s ease;
}

.guide-nav a.active,
.guide-nav a:hover {
  background: hsl(var(--primary));
  color: white;
}

.guide-nav .el-icon {
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
  border-radius: 50%;
  background: white;
  color: hsl(var(--primary));
  font-size: 22px;
}

.guide-nav span {
  display: grid;
  gap: 3px;
}

.guide-nav strong {
  font-size: 15px;
  font-weight: 950;
}

.guide-nav small {
  color: currentColor;
  opacity: 0.72;
  font-size: 12px;
  line-height: 1.45;
}

.guide-content {
  min-width: 0;
  padding: 24px;
  border: 1px solid hsl(var(--border));
  border-radius: 16px;
  background: white;
  box-shadow: 0 12px 30px rgb(27 54 96 / 0.08);
}

@media (max-width: 900px) {
  .guide-hero,
  .guide-container {
    grid-template-columns: 1fr;
  }

  .guide-hero img {
    max-height: 220px;
  }

  .guide-sidebar {
    position: static;
  }
}

@media (max-width: 560px) {
  .guide-hero div {
    padding: 28px 22px;
  }

  .guide-hero h1 {
    font-size: 30px;
  }

  .guide-content {
    padding: 18px;
  }
}
</style>
