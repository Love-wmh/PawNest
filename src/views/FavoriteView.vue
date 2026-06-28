<script setup lang="ts">
import { usePetStore } from '@/stores/petStore'
import PetCard from '@/components/PetCard.vue'

const petStore = usePetStore()
</script>

<template>
  <div class="favorite-page page-shell">
    <section class="favorite-hero">
      <div>
        <span>Favorites</span>
        <h1>我的收藏</h1>
        <p>把常看的用品和服务放在这里，后续浏览和预约更快。</p>
      </div>
      <RouterLink to="/home">继续逛逛</RouterLink>
    </section>

    <div v-if="petStore.favoriteItems.length > 0" class="items-grid">
      <PetCard v-for="item in petStore.favoriteItems" :key="item.id" :item="item" />
    </div>

    <div v-else class="empty-state">
      <div class="empty-icon">
        <el-icon><Star /></el-icon>
      </div>
      <h3>暂无收藏</h3>
      <p>从首页商品卡片右下角点击星标即可加入收藏。</p>
      <RouterLink to="/home" class="blue-button">返回首页</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.favorite-hero {
  margin-bottom: 24px;
  padding: 30px;
  border-radius: 16px;
  background: hsl(var(--primary));
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.favorite-hero span {
  color: hsl(var(--accent));
  font-size: 12px;
  font-weight: 950;
  text-transform: uppercase;
}

.favorite-hero h1 {
  margin-top: 4px;
  font-size: 34px;
  font-weight: 950;
}

.favorite-hero p {
  margin-top: 8px;
  color: rgb(255 255 255 / 0.84);
}

.favorite-hero a {
  height: 42px;
  padding: 0 20px;
  border-radius: 12px;
  background: white;
  color: hsl(var(--primary));
  display: inline-flex;
  align-items: center;
  font-weight: 950;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.empty-state {
  min-height: 360px;
  padding: 56px 24px;
  border: 1px solid hsl(var(--border));
  border-radius: 18px;
  background: white;
  box-shadow: 0 14px 32px rgb(27 54 96 / 0.08);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.empty-icon {
  width: 82px;
  height: 82px;
  border-radius: 50%;
  background: hsl(var(--secondary));
  color: hsl(var(--primary));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
}

.empty-state h3 {
  margin-top: 20px;
  font-size: 24px;
  font-weight: 950;
}

.empty-state p {
  margin: 8px 0 22px;
  color: hsl(var(--muted-foreground));
}

@media (max-width: 900px) {
  .items-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .favorite-hero {
    align-items: flex-start;
    flex-direction: column;
  }

  .items-grid {
    grid-template-columns: 1fr;
  }
}
</style>
