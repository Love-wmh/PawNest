<script setup lang="ts">
import { onMounted } from 'vue'
import BaseSection from '@/components/BaseSection.vue'

const careTips = [
  {
    iconName: 'Watermelon',
    title: '定期洗澡',
    desc: '建议每1-2周为宠物洗澡一次，使用宠物专用沐浴露，水温控制在38℃左右。',
    highlight: true
  },
  {
    iconName: 'Brush',
    title: '毛发护理',
    desc: '每天梳理宠物毛发，防止打结，促进血液循环，保持毛发光泽。',
    highlight: false
  },
  {
    iconName: 'MagicStick',
    title: '口腔清洁',
    desc: '每周为宠物刷牙2-3次，使用宠物专用牙膏，预防牙结石和口臭。',
    highlight: false
  },
  {
    iconName: 'FirstAidKit',
    title: '定期疫苗',
    desc: '按照兽医建议定期接种疫苗，做好驱虫工作，预防传染病。',
    highlight: true
  },
  {
    iconName: 'Bicycle',
    title: '适量运动',
    desc: '每天保证宠物有足够的运动时间，增强体质，保持心理健康。',
    highlight: false
  },
  {
    iconName: 'MoonNight',
    title: '充足睡眠',
    desc: '为宠物准备舒适的休息场所，保证每天12-14小时的睡眠时间。',
    highlight: false
  }
]

onMounted(() => {
  console.log('护理指南页面已加载')
})
</script>

<template>
  <div class="care-guide-view">
    <BaseSection title="宠物护理指南" subtitle="科学的护理方法，让爱宠更健康">
      <div class="tips-grid">
        <div
          v-for="(tip, index) in careTips"
          :key="index"
          class="tip-card"
          :class="{ 'tip-highlight': tip.highlight }"
        >
          <el-icon class="tip-icon" :size="40"><component :is="tip.iconName" /></el-icon>
          <h3 class="tip-title" v-highlight="tip.highlight">{{ tip.title }}</h3>
          <p class="tip-desc">{{ tip.desc }}</p>
        </div>
      </div>
    </BaseSection>

    <BaseSection title="护理小贴士">
      <div class="tips-list">
        <div class="tip-item">
          <span class="tip-number">1</span>
          <div class="tip-content">
            <h4>观察宠物状态</h4>
            <p>每天观察宠物的精神状态、食欲和排泄情况，发现异常及时就医。</p>
          </div>
        </div>
        <div class="tip-item">
          <span class="tip-number">2</span>
          <div class="tip-content">
            <h4>保持环境清洁</h4>
            <p>定期清洗宠物的窝垫、食盆和水盆，保持生活环境干净整洁。</p>
          </div>
        </div>
        <div class="tip-item">
          <span class="tip-number">3</span>
          <div class="tip-content">
            <h4>定期体检</h4>
            <p>建议每年带宠物进行一次全面体检，及时发现潜在健康问题。</p>
          </div>
        </div>
      </div>
    </BaseSection>
  </div>
</template>

<style scoped>
.care-guide-view {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.tip-card {
  background: hsl(var(--card));
  border-radius: var(--radius);
  padding: 28px;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  transition: all 0.2s;
}
.tip-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
}
.tip-card.tip-highlight {
  border-color: hsl(var(--accent));
  background: hsl(var(--accent) / 0.05);
}

.tip-icon {
  font-size: 40px;
  margin-bottom: 16px;
}
.tip-title {
  font-size: 18px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 12px;
}
.tip-desc {
  font-size: 14px;
  line-height: 1.7;
  color: hsl(var(--muted-foreground));
}

/* 小贴士列表 */
.tips-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.tip-item {
  display: flex;
  gap: 20px;
  background: hsl(var(--card));
  border-radius: var(--radius);
  padding: 24px;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.tip-number {
  width: 40px;
  height: 40px;
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  flex-shrink: 0;
}
.tip-content h4 {
  font-size: 16px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 8px;
}
.tip-content p {
  font-size: 14px;
  color: hsl(var(--muted-foreground));
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .tips-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 768px) {
  .tips-grid {
    grid-template-columns: 1fr;
  }
}
</style>
