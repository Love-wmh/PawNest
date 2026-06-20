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
  border: 1px solid hsl(var(--accent));
  border-radius: calc(var(--radius) - 2px);
  background: transparent;
  color: hsl(var(--accent));
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.favorite-button:hover {
  background: hsl(var(--accent) / 0.1);
}
.favorite-button.is-favorite {
  background: hsl(var(--accent));
  color: hsl(var(--accent-foreground));
  border-color: hsl(var(--accent));
}
.favorite-button.is-favorite:hover {
  background: hsl(var(--accent) / 0.9);
}
.fav-icon {
  font-size: 18px;
}
</style>
