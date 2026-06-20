<script setup lang="ts">
import type { PetItem } from '@/stores/petStore'
import { usePetStore } from '@/stores/petStore'
import { useRouter } from 'vue-router'

const props = defineProps<{
  item: PetItem
}>()

const emit = defineEmits<{
  (e: 'viewDetail', id: number): void
}>()

const petStore = usePetStore()
const router = useRouter()

const handleFavorite = () => {
  petStore.toggleFavorite(props.item.id)
}

const handleViewDetail = () => {
  router.push(`/pet/${props.item.id}`)
  emit('viewDetail', props.item.id)
}
</script>

<template>
  <div class="pet-card" @click="handleViewDetail">
    <div class="card-image">
      <img :src="item.image" :alt="item.name" />
      <span class="card-type-badge">{{ item.type }}</span>
    </div>
    <div class="card-body">
      <h3 class="card-title">{{ item.name }}</h3>
      <p class="card-desc">{{ item.description }}</p>
      <div class="card-tags">
        <span
          v-for="tag in item.tags"
          :key="tag"
          class="tag"
          :class="{ 'tag-hot': tag === '热销' || tag === '推荐' }"
          v-highlight
        >
          {{ tag }}
        </span>
      </div>
      <div class="card-footer">
        <span class="card-price">¥{{ item.price }}</span>
        <button
          class="fav-btn"
          :class="{ 'is-fav': petStore.isFavorite(item.id) }"
          @click.stop="handleFavorite"
        >
          {{ petStore.isFavorite(item.id) ? '★ 已收藏' : '☆ 收藏' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pet-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid var(--color-border);
}
.pet-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
}
.card-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}
.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}
.pet-card:hover .card-image img {
  transform: scale(1.05);
}
.card-type-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: var(--color-primary);
  color: #fff;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}
.card-body {
  padding: 16px;
}
.card-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 8px;
}
.card-desc {
  font-size: 13px;
  color: #888;
  line-height: 1.5;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}
.tag {
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  background: #f0f0f0;
  color: #666;
}
.tag-hot {
  background: rgba(245, 165, 36, 0.15);
  color: var(--color-accent);
}
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.card-price {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-accent);
}
.fav-btn {
  border: none;
  background: none;
  cursor: pointer;
  font-size: 14px;
  color: #999;
  padding: 6px 12px;
  border-radius: 8px;
  transition: all 0.25s;
}
.fav-btn:hover {
  background: rgba(245, 165, 36, 0.1);
}
.fav-btn.is-fav {
  color: var(--color-accent);
  font-weight: 600;
}
</style>
