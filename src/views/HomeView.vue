<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePetStore } from '@/stores/petStore'
import PetCard from '@/components/PetCard.vue'
import BaseSection from '@/components/BaseSection.vue'

const petStore = usePetStore()
const router = useRouter()

// 搜索关键词
const keyword = ref('')
// 当前选中分类
const activeCategory = ref('all')

// 分类列表
const categories = [
  { key: 'all', label: '全部' },
  { key: 'food', label: '食品' },
  { key: 'toy', label: '玩具' },
  { key: 'nest', label: '窝垫' },
  { key: 'accessory', label: '配饰' },
  { key: 'service', label: '服务' }
]

// 根据搜索词和分类过滤
const filteredItems = computed(() => {
  return petStore.items.filter(item => {
    const matchKeyword = !keyword.value || item.name.includes(keyword.value) || item.description.includes(keyword.value)
    const matchCategory = activeCategory.value === 'all' || item.category === activeCategory.value
    return matchKeyword && matchCategory
  })
})

// 监听搜索关键词
watch(keyword, (value) => {
  console.log('当前搜索关键词：', value)
})

// 切换分类
const setCategory = (category: string) => {
  activeCategory.value = category
}

// 页面加载时初始化
onMounted(() => {
  console.log('首页已加载')
})
</script>

<template>
  <div class="home-view">
    <!-- Banner -->
    <section class="hero-banner">
      <div class="banner-content">
        <h1 class="banner-title">宠爱生活，从这里开始</h1>
        <p class="banner-subtitle">为您的爱宠提供最贴心的生活服务</p>
        <div class="banner-actions">
          <el-button type="primary" size="large" @click="router.push('/appointment')">立即预约</el-button>
          <el-button size="large" @click="router.push('/guide')">养宠指南</el-button>
        </div>
      </div>
    </section>

    <!-- 服务分类 -->
    <BaseSection title="服务分类" subtitle="为您的宠物提供全方位服务">
      <div class="category-grid">
        <div
          v-for="cat in categories.slice(1)"
          :key="cat.key"
          class="category-card"
          :class="{ active: activeCategory === cat.key }"
          @click="setCategory(cat.key)"
        >
          <span class="category-icon">
            <el-icon v-if="cat.key === 'food'" :size="32"><Food /></el-icon>
            <el-icon v-else-if="cat.key === 'toy'" :size="32"><Baseball /></el-icon>
            <el-icon v-else-if="cat.key === 'nest'" :size="32"><House /></el-icon>
            <el-icon v-else-if="cat.key === 'accessory'" :size="32"><Present /></el-icon>
            <el-icon v-else :size="32"><Scissor /></el-icon>
          </span>
          <span class="category-label">{{ cat.label }}</span>
        </div>
      </div>
    </BaseSection>

    <!-- 搜索筛选 -->
    <section class="search-section">
      <div class="search-container">
        <el-input
          v-model="keyword"
          placeholder="搜索宠物用品或服务..."
          size="large"
          clearable
          class="search-input"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <div class="filter-tags">
          <el-tag
            v-for="cat in categories"
            :key="cat.key"
            :type="activeCategory === cat.key ? 'primary' : 'info'"
            class="filter-tag"
            @click="setCategory(cat.key)"
          >
            {{ cat.label }}
          </el-tag>
        </div>
      </div>
    </section>

    <!-- 热门用品/服务 -->
    <BaseSection title="热门推荐" subtitle="精选优质宠物用品与服务">
      <div class="pet-grid" v-if="filteredItems.length > 0">
        <PetCard
          v-for="item in filteredItems"
          :key="item.id"
          :item="item"
        />
      </div>
      <el-empty v-else description="没有找到相关内容" />
    </BaseSection>
  </div>
</template>

<style scoped>
.home-view {
  padding-bottom: 40px;
}

/* Banner */
.hero-banner {
  background: hsl(var(--primary));
  padding: 80px 24px;
  text-align: center;
  color: hsl(var(--primary-foreground));
}
.banner-content {
  max-width: 800px;
  margin: 0 auto;
}
.banner-title {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 16px;
  text-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.banner-subtitle {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 32px;
}
.banner-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}
.banner-actions .el-button {
  padding: 12px 32px;
  font-size: 16px;
}

/* 分类 */
.category-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  max-width: 800px;
  margin: 0 auto;
}
.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px;
  background: hsl(var(--card));
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.category-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
}
.category-card.active {
  border-color: hsl(var(--primary));
  background: hsl(var(--primary) / 0.05);
}
.category-icon {
  font-size: 32px;
}
.category-label {
  font-size: 14px;
  font-weight: 500;
  color: hsl(var(--foreground));
}

/* 搜索 */
.search-section {
  padding: 0 24px 40px;
  max-width: 1200px;
  margin: 0 auto;
}
.search-container {
  background: hsl(var(--card));
  padding: 24px;
  border-radius: var(--radius);
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.search-input {
  margin-bottom: 16px;
}
.filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.filter-tag {
  cursor: pointer;
  transition: all 0.2s;
}
.filter-tag:hover {
  transform: scale(1.05);
}

/* 商品网格 */
.pet-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  padding: 0 24px;
  max-width: 1200px;
  margin: 0 auto;
}

/* 响应式 */
@media (max-width: 1024px) {
  .pet-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .category-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 768px) {
  .hero-banner {
    padding: 50px 20px;
  }
  .banner-title {
    font-size: 28px;
  }
  .banner-subtitle {
    font-size: 15px;
  }
  .pet-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  .category-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .banner-actions {
    flex-direction: column;
    gap: 12px;
  }
}
@media (max-width: 480px) {
  .pet-grid {
    grid-template-columns: 1fr;
  }
}
</style>
