<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePetStore } from '@/stores/petStore'
import PetCard from '@/components/PetCard.vue'
import BaseSection from '@/components/BaseSection.vue'

interface CategoryItem {
  key: string
  label: string
  image: string
}

const petStore = usePetStore()
const router = useRouter()
const route = useRoute()

const keyword = ref('')
const activeCategory = ref('all')

const categories: CategoryItem[] = [
  {
    key: 'all',
    label: '全部',
    image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=400&fit=crop'
  },
  {
    key: 'food',
    label: '食品',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop'
  },
  {
    key: 'toy',
    label: '玩具',
    image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&h=400&fit=crop'
  },
  {
    key: 'nest',
    label: '窝垫',
    image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=400&h=400&fit=crop'
  },
  {
    key: 'accessory',
    label: '配饰',
    image: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=400&h=400&fit=crop'
  },
  {
    key: 'service',
    label: '服务',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&h=400&fit=crop'
  }
]

const categoryMap = computed(() => Object.fromEntries(categories.map(item => [item.key, item.label])))

const filteredItems = computed(() => {
  return petStore.items.filter(item => {
    const matchKeyword = !keyword.value || item.name.includes(keyword.value) || item.description.includes(keyword.value)
    const matchCategory = activeCategory.value === 'all' || item.category === activeCategory.value
    return matchKeyword && matchCategory
  })
})

const serviceItems = computed(() => petStore.services.slice(0, 4))

const setCategory = (category: string) => {
  activeCategory.value = category
}

watch(
  () => route.query,
  query => {
    if (typeof query.q === 'string') keyword.value = query.q
    if (typeof query.category === 'string') activeCategory.value = query.category
  },
  { immediate: true }
)

onMounted(() => {
  console.log('首页已加载')
})
</script>

<template>
  <div class="home-view">
    <section class="notice-bar container">
      <span>今日服务状态稳定</span>
      <strong>支持用品选购、收藏清单与到店服务预约</strong>
    </section>

    <section class="hero container">
      <div class="hero-copy">
        <span class="eyebrow">Pet supplies and care</span>
        <h1>给爱宠的日常，一站配齐</h1>
        <p>用品、护理、寄养、健康咨询集中管理，页面更清爽，操作更直接。</p>
        <div class="hero-actions">
          <button class="blue-button" @click="router.push('/appointment')">预约服务</button>
          <button class="ghost-button" @click="router.push('/guide')">查看指南</button>
        </div>
      </div>
      <div class="hero-media">
        <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=900&h=520&fit=crop" alt="宠物生活服务" />
      </div>
    </section>

    <section class="member-strip container">
      <div class="hello-card">
        <h2>Hey, friend!</h2>
        <button @click="router.push('/favorite')">查看收藏</button>
      </div>
      <div class="strip-card">
        <el-icon><Goods /></el-icon>
        <div>
          <strong>用品清单</strong>
          <span>按食品、玩具、窝垫与配饰快速筛选</span>
        </div>
      </div>
      <div class="strip-card">
        <el-icon><Service /></el-icon>
        <div>
          <strong>服务预约</strong>
          <span>洗护、美容、寄养与健康咨询一页完成</span>
        </div>
      </div>
    </section>

    <section class="shop-for container">
      <h2>今天想为谁准备点什么？</h2>
      <div class="animal-row">
        <button
          v-for="cat in categories"
          :key="cat.key"
          class="animal-item"
          :class="{ active: activeCategory === cat.key }"
          @click="setCategory(cat.key)"
        >
          <span class="animal-photo"><img :src="cat.image" :alt="cat.label" /></span>
          <span>{{ cat.label }}</span>
        </button>
      </div>
    </section>

    <section class="search-panel container surface">
      <div class="search-title">
        <strong>{{ categoryMap[activeCategory] || '全部' }}</strong>
        <span>{{ filteredItems.length }} 个结果</span>
      </div>
      <el-input v-model="keyword" size="large" clearable placeholder="在当前分类中搜索">
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
    </section>

    <BaseSection class="container" title="精选用品与服务" subtitle="按截图风格重组为更利落的商品流">
      <div v-if="filteredItems.length > 0" class="product-grid">
        <PetCard v-for="item in filteredItems" :key="item.id" :item="item" />
      </div>
      <el-empty v-else description="没有找到相关内容" />
    </BaseSection>

    <BaseSection class="container" title="常用服务" subtitle="高频预约入口">
      <div class="service-grid">
        <button v-for="item in serviceItems" :key="item.id" class="service-card" @click="router.push(`/pet/${item.id}`)">
          <img :src="item.image" :alt="item.name" />
          <span>{{ item.name }}</span>
          <strong>¥{{ item.price }} 起</strong>
        </button>
      </div>
    </BaseSection>
  </div>
</template>

<style scoped>
.home-view {
  padding-bottom: 24px;
}

.notice-bar {
  height: 34px;
  margin-top: 16px;
  border-radius: 8px;
  background: hsl(91 82% 84%);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: hsl(var(--foreground));
  font-size: 14px;
}

.notice-bar span {
  font-weight: 900;
}

.hero {
  margin-top: 16px;
  min-height: 296px;
  display: grid;
  grid-template-columns: 0.9fr 1.35fr;
  overflow: hidden;
  border-radius: 12px;
  background: linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(224 76% 39%) 100%);
  color: white;
}

.hero-copy {
  padding: 46px 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.eyebrow {
  width: fit-content;
  margin-bottom: 14px;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.16);
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
}

.hero h1 {
  max-width: 480px;
  font-size: 44px;
  line-height: 1.06;
  font-weight: 950;
}

.hero p {
  max-width: 430px;
  margin-top: 16px;
  color: rgb(255 255 255 / 0.88);
  font-size: 16px;
  line-height: 1.7;
}

.hero-actions {
  margin-top: 26px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.hero .ghost-button {
  border-color: rgb(255 255 255 / 0.4);
}

.hero-media {
  min-height: 296px;
  clip-path: ellipse(92% 92% at 66% 50%);
  background: hsl(var(--muted));
}

.hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.member-strip {
  margin-top: 30px;
  display: grid;
  grid-template-columns: 1.1fr 1fr 1fr;
  gap: 16px;
  padding: 18px;
  border-radius: 14px;
  background: hsl(var(--muted));
}

.hello-card,
.strip-card {
  min-height: 78px;
  border-radius: 14px;
  background: white;
  display: flex;
  align-items: center;
}

.hello-card {
  justify-content: space-between;
  padding: 18px 22px;
}

.hello-card h2 {
  font-size: 26px;
  font-weight: 950;
}

.hello-card button {
  height: 48px;
  padding: 0 26px;
  border: 0;
  border-radius: 12px;
  background: hsl(var(--primary));
  color: white;
  font-weight: 900;
  cursor: pointer;
}

.strip-card {
  gap: 14px;
  padding: 14px 18px;
}

.strip-card .el-icon {
  width: 52px;
  height: 52px;
  flex: 0 0 52px;
  border-radius: 50%;
  background: hsl(var(--secondary));
  color: hsl(var(--primary));
  font-size: 26px;
}

.strip-card div {
  display: grid;
  gap: 4px;
}

.strip-card strong {
  font-size: 14px;
  font-weight: 950;
}

.strip-card span {
  color: hsl(var(--primary));
  font-size: 13px;
}

.shop-for {
  margin-top: 30px;
}

.shop-for h2 {
  font-size: 22px;
  font-weight: 950;
  margin-bottom: 18px;
}

.animal-row {
  display: grid;
  grid-template-columns: repeat(6, minmax(110px, 1fr));
  gap: 18px;
}

.animal-item {
  border: 0;
  background: transparent;
  display: grid;
  gap: 10px;
  justify-items: center;
  color: hsl(var(--foreground));
  font-weight: 800;
  cursor: pointer;
}

.animal-photo {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  background: hsl(var(--muted));
  border: 4px solid transparent;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.animal-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.animal-item:hover .animal-photo,
.animal-item.active .animal-photo {
  border-color: hsl(var(--primary));
  transform: translateY(-2px);
}

.search-panel {
  margin-top: 32px;
  padding: 18px;
  display: grid;
  grid-template-columns: auto minmax(220px, 420px);
  justify-content: space-between;
  align-items: center;
  gap: 18px;
}

.search-title {
  display: grid;
  gap: 2px;
}

.search-title strong {
  font-size: 18px;
  font-weight: 950;
}

.search-title span {
  color: hsl(var(--muted-foreground));
  font-size: 13px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.service-card {
  min-width: 0;
  min-height: 126px;
  padding: 0;
  border: 1px solid hsl(var(--border));
  border-radius: 14px;
  overflow: hidden;
  background: white;
  display: grid;
  grid-template-columns: 108px 1fr;
  grid-template-rows: 1fr 1fr;
  text-align: left;
  cursor: pointer;
}

.service-card img {
  grid-row: 1 / 3;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.service-card span {
  align-self: end;
  padding: 14px 14px 2px;
  font-size: 15px;
  font-weight: 950;
}

.service-card strong {
  padding: 2px 14px 14px;
  color: hsl(var(--primary));
}

@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .hero-media {
    clip-path: none;
    max-height: 260px;
  }

  .member-strip,
  .product-grid,
  .service-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .animal-row {
    grid-template-columns: repeat(3, minmax(100px, 1fr));
  }
}

@media (max-width: 640px) {
  .notice-bar {
    height: auto;
    min-height: 34px;
    padding: 8px 12px;
    flex-direction: column;
    gap: 2px;
    text-align: center;
  }

  .hero-copy {
    padding: 34px 24px;
  }

  .hero h1 {
    font-size: 32px;
  }

  .member-strip,
  .search-panel,
  .product-grid,
  .service-grid {
    grid-template-columns: 1fr;
  }

  .hello-card {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .animal-row {
    grid-template-columns: repeat(2, minmax(100px, 1fr));
  }
}
</style>
