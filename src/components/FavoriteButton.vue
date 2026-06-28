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
  <button class="favorite-button" :class="{ active: isFav }" @click="toggle">
    <el-icon><StarFilled v-if="isFav" /><Star v-else /></el-icon>
    <span>{{ isFav ? '已收藏' : '收藏' }}</span>
  </button>
</template>

<style scoped>
.favorite-button {
  min-height: 42px;
  padding: 0 20px;
  border: 1px solid hsl(var(--primary));
  border-radius: 12px;
  background: white;
  color: hsl(var(--primary));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 950;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

.favorite-button.active,
.favorite-button:hover {
  background: hsl(var(--primary));
  color: white;
}
</style>
