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
  <article class="pet-card" @click="handleViewDetail">
    <div class="card-image">
      <img :src="item.image" :alt="item.name" />
      <span>{{ item.type }}</span>
    </div>
    <div class="card-body">
      <div class="rating">★★★★★</div>
      <h3>{{ item.name }}</h3>
      <p>{{ item.description }}</p>
      <div class="card-meta">
        <strong>¥{{ item.price }}</strong>
        <button
          class="fav-btn"
          :class="{ active: petStore.isFavorite(item.id) }"
          @click.stop="handleFavorite"
          aria-label="收藏"
        >
          <el-icon><StarFilled v-if="petStore.isFavorite(item.id)" /><Star v-else /></el-icon>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.pet-card {
  min-width: 0;
  overflow: hidden;
  cursor: pointer;
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 14px;
  box-shadow: 0 8px 22px rgb(27 54 96 / 0.07);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.pet-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px rgb(27 54 96 / 0.12);
}

.card-image {
  position: relative;
  height: 188px;
  background: hsl(var(--muted));
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-image span {
  position: absolute;
  left: 12px;
  top: 12px;
  padding: 5px 10px;
  border-radius: 999px;
  background: white;
  color: hsl(var(--primary));
  font-size: 12px;
  font-weight: 900;
}

.card-body {
  padding: 15px;
}

.rating {
  color: hsl(var(--accent));
  font-size: 12px;
  letter-spacing: 1px;
  margin-bottom: 6px;
}

.card-body h3 {
  min-height: 42px;
  color: hsl(var(--foreground));
  font-size: 16px;
  line-height: 1.3;
  font-weight: 900;
}

.card-body p {
  height: 42px;
  margin-top: 8px;
  color: hsl(var(--muted-foreground));
  font-size: 13px;
  line-height: 1.6;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.card-meta {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-meta strong {
  color: hsl(var(--primary));
  font-size: 22px;
  line-height: 1;
}

.fav-btn {
  width: 38px;
  height: 38px;
  border: 1px solid hsl(var(--border));
  border-radius: 50%;
  background: white;
  color: hsl(var(--primary));
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.fav-btn.active,
.fav-btn:hover {
  background: hsl(var(--primary));
  color: white;
  border-color: hsl(var(--primary));
}
</style>
