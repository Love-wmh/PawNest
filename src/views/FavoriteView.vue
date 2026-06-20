<script setup lang="ts">
import { usePetStore } from '@/stores/petStore'
import PetCard from '@/components/PetCard.vue'

const petStore = usePetStore()
</script>

<template>
  <div class="favorite-page">
    <div class="page-container">
      <h1 class="page-title">我的收藏</h1>
      
      <div v-if="petStore.favoriteItems.length > 0" class="favorite-list">
        <div class="items-grid">
          <PetCard
            v-for="item in petStore.favoriteItems"
            :key="item.id"
            :item="item"
          />
        </div>
      </div>
      
      <div v-else class="empty-state">
        <div class="empty-icon">☆</div>
        <h3 class="empty-title">暂无收藏</h3>
        <p class="empty-desc">您还没有收藏任何商品，快去逛逛吧</p>
        <RouterLink to="/home" class="back-home-btn">返回首页</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.favorite-page {
  min-height: calc(100vh - 64px);
  background: hsl(var(--background));
  padding: 32px 0;
}

.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: hsl(var(--foreground));
  margin-bottom: 32px;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  background: hsl(var(--card));
  border-radius: var(--radius);
  border: 1px solid hsl(var(--border));
}

.empty-icon {
  font-size: 64px;
  color: hsl(var(--muted-foreground));
  margin-bottom: 20px;
}

.empty-title {
  font-size: 20px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 8px;
}

.empty-desc {
  font-size: 14px;
  color: hsl(var(--muted-foreground));
  margin-bottom: 24px;
}

.back-home-btn {
  display: inline-block;
  padding: 10px 24px;
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  text-decoration: none;
  border-radius: calc(var(--radius) - 2px);
  font-weight: 500;
  transition: opacity 0.2s;
}

.back-home-btn:hover {
  opacity: 0.9;
}

@media (max-width: 768px) {
  .page-container {
    padding: 0 16px;
  }
  
  .page-title {
    font-size: 24px;
    margin-bottom: 24px;
  }
  
  .items-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 16px;
  }
  
  .empty-state {
    padding: 60px 20px;
  }
  
  .empty-icon {
    font-size: 48px;
  }
}
</style>
