<script setup lang="ts">
defineProps<{
  title?: string
  subtitle?: string
}>()
</script>

<template>
  <section class="base-section">
    <div class="section-header" v-if="title || $slots.header">
      <slot name="header">
        <h2 class="section-title">{{ title }}</h2>
        <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
      </slot>
    </div>
    <div class="section-content">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.base-section {
  margin-bottom: 48px;
}
.section-header {
  text-align: center;
  margin-bottom: 32px;
}
.section-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}
.section-subtitle {
  font-size: 15px;
  color: #888;
}
.section-content {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
