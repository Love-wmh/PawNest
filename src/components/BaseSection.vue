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
  margin: 42px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
  margin-bottom: 20px;
}

.section-title {
  font-size: 25px;
  line-height: 1.2;
  font-weight: 900;
  color: hsl(var(--foreground));
}

.section-subtitle {
  margin-top: 6px;
  color: hsl(var(--muted-foreground));
  font-size: 14px;
}

.section-content {
  width: 100%;
}

@media (max-width: 640px) {
  .section-header {
    display: block;
  }
}
</style>
