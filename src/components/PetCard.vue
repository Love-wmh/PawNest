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
  background: hsl(var(--card));
  border-radius: var(--radius);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.pet-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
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
  transition: transform 0.3s;
}
.pet-card:hover .card-image img {
  transform: scale(1.05);
}
.card-type-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  padding: 4px 12px;
  border-radius: calc(var(--radius) - 2px);
  font-size: 12px;
  font-weight: 600;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.card-body {
  padding: 16px;
}
.card-title {
  font-size: 16px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 8px;
}
.card-desc {
  font-size: 13px;
  color: hsl(var(--muted-foreground));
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
  border-radius: calc(var(--radius) - 2px);
  font-size: 12px;
  background: hsl(var(--secondary));
  color: hsl(var(--secondary-foreground));
  font-weight: 500;
}
.tag-hot {
  background: hsl(var(--accent) / 0.1);
  color: hsl(var(--accent));
}
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.card-price {
  font-size: 20px;
  font-weight: 700;
  color: hsl(var(--accent));
}
.fav-btn {
  border: none;
  background: none;
  cursor: pointer;
  font-size: 14px;
  color: hsl(var(--muted-foreground));
  padding: 6px 12px;
  border-radius: calc(var(--radius) - 2px);
  transition: all 0.2s;
  font-weight: 500;
}
.fav-btn:hover {
  background: hsl(var(--accent) / 0.1);
  color: hsl(var(--accent));
}
.fav-btn.is-fav {
  color: hsl(var(--accent));
  font-weight: 600;
}
</style>
