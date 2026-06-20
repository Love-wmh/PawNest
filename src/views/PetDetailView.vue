<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePetStore } from '@/stores/petStore'
import FavoriteButton from '@/components/FavoriteButton.vue'
import PetCard from '@/components/PetCard.vue'
import BaseSection from '@/components/BaseSection.vue'

const route = useRoute()
const router = useRouter()
const petStore = usePetStore()

// 获取当前宠物ID
const petId = computed(() => Number(route.params.id))

// 获取当前宠物信息
const currentItem = computed(() => petStore.getItemById(petId.value))

// 是否已收藏
const isFavorite = computed({
  get: () => petStore.isFavorite(petId.value),
  set: () => petStore.toggleFavorite(petId.value)
})

// 相关推荐
const relatedItems = computed(() => {
  if (!currentItem.value) return []
  return petStore.items
    .filter(item => item.id !== petId.value && item.category === currentItem.value.category)
    .slice(0, 3)
})

// 返回列表
const goBack = () => {
  router.push('/home')
}

// 页面加载
onMounted(() => {
  if (!currentItem.value) {
    console.warn('未找到对应的宠物信息')
  }
})
</script>

<template>
  <div class="pet-detail-view">
    <div class="detail-container" v-if="currentItem">
      <!-- 返回按钮 -->
      <el-button class="back-btn" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
        返回首页
      </el-button>

      <!-- 详情卡片 -->
      <div class="detail-card">
        <div class="detail-image">
          <img :src="currentItem.image" :alt="currentItem.name" />
          <span class="detail-type-badge">{{ currentItem.type }}</span>
        </div>
        <div class="detail-info">
          <h1 class="detail-title">{{ currentItem.name }}</h1>
          <div class="detail-tags">
            <el-tag
              v-for="tag in currentItem.tags"
              :key="tag"
              :type="tag === '热销' || tag === '推荐' ? 'warning' : 'info'"
              class="detail-tag"
            >
              {{ tag }}
            </el-tag>
          </div>
          <p class="detail-desc">{{ currentItem.description }}</p>
          <div class="detail-price">
            <span class="price-label">价格</span>
            <span class="price-value">¥{{ currentItem.price }}</span>
          </div>
          <div class="detail-actions">
            <FavoriteButton v-model="isFavorite" />
            <el-button type="primary" size="large" @click="router.push('/appointment')">
              立即预约
            </el-button>
          </div>
        </div>
      </div>

      <!-- 相关推荐 -->
      <BaseSection
        v-if="relatedItems.length > 0"
        title="相关推荐"
        subtitle="您可能还喜欢这些"
      >
        <div class="related-grid">
          <PetCard
            v-for="item in relatedItems"
            :key="item.id"
            :item="item"
          />
        </div>
      </BaseSection>
    </div>

    <!-- 未找到 -->
    <div class="not-found" v-else>
      <el-empty description="未找到该宠物信息">
        <el-button type="primary" @click="goBack">返回首页</el-button>
      </el-empty>
    </div>
  </div>
</template>

<style scoped>
.pet-detail-view {
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.back-btn {
  margin-bottom: 24px;
}

.detail-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background: hsl(var(--card));
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid hsl(var(--border));
  margin-bottom: 48px;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.detail-image {
  position: relative;
  height: 100%;
  min-height: 400px;
}
.detail-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.detail-type-badge {
  position: absolute;
  top: 20px;
  right: 20px;
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  padding: 6px 16px;
  border-radius: calc(var(--radius) - 2px);
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.detail-info {
  padding: 40px 40px 40px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.detail-title {
  font-size: 32px;
  font-weight: 700;
  color: hsl(var(--foreground));
  margin-bottom: 16px;
}
.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}
.detail-desc {
  font-size: 16px;
  line-height: 1.8;
  color: hsl(var(--muted-foreground));
  margin-bottom: 24px;
}
.detail-price {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 32px;
}
.price-label {
  font-size: 14px;
  color: hsl(var(--muted-foreground));
}
.price-value {
  font-size: 36px;
  font-weight: 700;
  color: hsl(var(--accent));
}
.detail-actions {
  display: flex;
  gap: 16px;
  align-items: center;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.not-found {
  padding: 80px 24px;
  text-align: center;
}

@media (max-width: 768px) {
  .detail-card {
    grid-template-columns: 1fr;
  }
  .detail-image {
    min-height: 250px;
  }
  .detail-info {
    padding: 24px;
  }
  .detail-title {
    font-size: 24px;
  }
  .price-value {
    font-size: 28px;
  }
  .related-grid {
    grid-template-columns: 1fr;
  }
  .detail-actions {
    flex-direction: column;
  }
}
</style>
