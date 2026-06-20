<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const isFav = computed(() => props.modelValue)

const toggle = () => {
  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <button
    class="favorite-button"
    :class="{ 'is-favorite': isFav }"
    @click="toggle"
  >
    <span class="fav-icon">{{ isFav ? '★' : '☆' }}</span>
    <span class="fav-text">{{ isFav ? '已收藏' : '收藏' }}</span>
  </button>
</template>

<style scoped>
.favorite-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  border: 2px solid var(--color-accent);
  border-radius: 24px;
  background: transparent;
  color: var(--color-accent);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s;
}
.favorite-button:hover {
  background: rgba(245, 165, 36, 0.1);
  transform: scale(1.05);
}
.favorite-button.is-favorite {
  background: var(--color-accent);
  color: #fff;
}
.favorite-button.is-favorite:hover {
  background: #e0941e;
}
.fav-icon {
  font-size: 18px;
}
</style>
