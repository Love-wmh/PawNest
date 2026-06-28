<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePetStore } from '@/stores/petStore'
import FavoriteButton from '@/components/FavoriteButton.vue'
import PetCard from '@/components/PetCard.vue'
import BaseSection from '@/components/BaseSection.vue'

const route = useRoute()
const router = useRouter()
const petStore = usePetStore()

const petId = computed(() => Number(route.params.id))
const currentItem = computed(() => petStore.getItemById(petId.value))

const isFavorite = computed({
  get: () => petStore.isFavorite(petId.value),
  set: () => petStore.toggleFavorite(petId.value)
})

const relatedItems = computed(() => {
  if (!currentItem.value) return []
  return petStore.items
    .filter(item => item.id !== petId.value && item.category === currentItem.value?.category)
    .slice(0, 4)
})

const goBack = () => {
  router.push('/home')
}

onMounted(() => {
  if (!currentItem.value) {
    console.warn('未找到对应的宠物信息')
  }
})
</script>

<template>
  <div class="pet-detail-view page-shell">
    <template v-if="currentItem">
      <button class="back-link" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
        返回首页
      </button>

      <section class="detail-card">
        <div class="detail-image">
          <img :src="currentItem.image" :alt="currentItem.name" />
        </div>
        <div class="detail-info">
          <span class="type-pill">{{ currentItem.type }}</span>
          <h1>{{ currentItem.name }}</h1>
          <p>{{ currentItem.description }}</p>

          <div class="tag-row">
            <span v-for="tag in currentItem.tags" :key="tag">{{ tag }}</span>
          </div>

          <div class="price-box">
            <span>参考价格</span>
            <strong>¥{{ currentItem.price }}</strong>
          </div>

          <div class="detail-actions">
            <FavoriteButton v-model="isFavorite" />
            <button class="blue-button" @click="router.push('/appointment')">
              {{ currentItem.type === '服务' ? '立即预约' : '咨询购买' }}
            </button>
          </div>
        </div>
      </section>

      <BaseSection v-if="relatedItems.length > 0" title="相关推荐" subtitle="同分类下的其他内容">
        <div class="related-grid">
          <PetCard v-for="item in relatedItems" :key="item.id" :item="item" />
        </div>
      </BaseSection>
    </template>

    <div class="not-found surface" v-else>
      <el-empty description="未找到该内容">
        <button class="blue-button" @click="goBack">返回首页</button>
      </el-empty>
    </div>
  </div>
</template>

<style scoped>
.back-link {
  height: 38px;
  margin-bottom: 18px;
  padding: 0 14px;
  border: 1px solid hsl(var(--border));
  border-radius: 999px;
  background: white;
  color: hsl(var(--primary));
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 900;
  cursor: pointer;
}

.detail-card {
  display: grid;
  grid-template-columns: minmax(320px, 0.95fr) minmax(0, 1fr);
  overflow: hidden;
  background: white;
  border: 1px solid hsl(var(--border));
  border-radius: 18px;
  box-shadow: 0 16px 36px rgb(27 54 96 / 0.1);
}

.detail-image {
  min-height: 480px;
  background: hsl(var(--muted));
}

.detail-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.detail-info {
  padding: 46px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.type-pill {
  width: fit-content;
  padding: 7px 12px;
  border-radius: 999px;
  background: hsl(var(--secondary));
  color: hsl(var(--primary));
  font-size: 12px;
  font-weight: 950;
}

.detail-info h1 {
  margin-top: 16px;
  font-size: 40px;
  line-height: 1.12;
  font-weight: 950;
}

.detail-info p {
  margin-top: 16px;
  color: hsl(var(--muted-foreground));
  font-size: 16px;
  line-height: 1.8;
}

.tag-row {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-row span {
  padding: 6px 11px;
  border-radius: 999px;
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  font-size: 12px;
  font-weight: 900;
}

.price-box {
  margin-top: 28px;
  padding: 18px;
  border-radius: 16px;
  background: hsl(var(--background));
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.price-box span {
  color: hsl(var(--muted-foreground));
  font-size: 13px;
  font-weight: 800;
}

.price-box strong {
  color: hsl(var(--primary));
  font-size: 34px;
  line-height: 1;
}

.detail-actions {
  margin-top: 24px;
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.not-found {
  padding: 60px 24px;
}

@media (max-width: 900px) {
  .detail-card {
    grid-template-columns: 1fr;
  }

  .detail-image {
    min-height: 320px;
  }

  .related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .detail-info {
    padding: 28px;
  }

  .detail-info h1 {
    font-size: 30px;
  }

  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
