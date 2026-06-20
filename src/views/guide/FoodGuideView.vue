<script setup lang="ts">
import { onMounted } from 'vue'
import BaseSection from '@/components/BaseSection.vue'

const foodTips = [
  {
    icon: '🥩',
    title: '优质蛋白',
    desc: '选择高蛋白、低脂肪的肉类，如鸡肉、鱼肉，为宠物提供充足能量。',
    highlight: true
  },
  {
    icon: '🥬',
    title: '适量蔬菜',
    desc: '适当添加胡萝卜、南瓜等蔬菜，补充维生素和膳食纤维。',
    highlight: false
  },
  {
    icon: '💧',
    title: '充足饮水',
    desc: '保证宠物随时有新鲜干净的饮用水，每天更换水源。',
    highlight: true
  },
  {
    icon: '🚫',
    title: '禁忌食物',
    desc: '避免喂食巧克力、葡萄、洋葱、大蒜等对宠物有害的食物。',
    highlight: true
  },
  {
    icon: '⏰',
    title: '定时定量',
    desc: '建立规律的喂食时间，成年宠物每天喂食1-2次，避免过量。',
    highlight: false
  },
  {
    icon: '🔄',
    title: '换粮过渡',
    desc: '更换粮食时，采用7天过渡法，逐步混合新旧粮食，避免肠胃不适。',
    highlight: false
  }
]

const petFoodGuide = [
  {
    pet: '猫咪',
    icon: '🐱',
    tips: [
      '选择高蛋白猫粮，满足肉食需求',
      '适当补充牛磺酸，保护视力',
      '避免喂食牛奶，可选择羊奶',
      '控制零食量，防止肥胖'
    ]
  },
  {
    pet: '狗狗',
    icon: '🐶',
    tips: [
      '选择营养均衡的狗粮',
      '适当补充钙质，保护关节',
      '避免喂食骨头，防止划伤肠道',
      '大型犬注意控制进食速度'
    ]
  }
]

onMounted(() => {
  console.log('饮食建议页面已加载')
})
</script>

<template>
  <div class="food-guide-view">
    <BaseSection title="宠物饮食建议" subtitle="科学的饮食搭配，让爱宠更健康">
      <div class="tips-grid">
        <div
          v-for="(tip, index) in foodTips"
          :key="index"
          class="tip-card"
          :class="{ 'tip-highlight': tip.highlight }"
        >
          <div class="tip-icon">{{ tip.icon }}</div>
          <h3 class="tip-title" v-highlight="tip.highlight">{{ tip.title }}</h3>
          <p class="tip-desc">{{ tip.desc }}</p>
        </div>
      </div>
    </BaseSection>

    <BaseSection title="不同宠物的饮食要点">
      <div class="pet-guide-grid">
        <div v-for="guide in petFoodGuide" :key="guide.pet" class="pet-guide-card">
          <div class="pet-header">
            <span class="pet-icon">{{ guide.icon }}</span>
            <h3>{{ guide.pet }}</h3>
          </div>
          <ul class="pet-tips">
            <li v-for="(tip, idx) in guide.tips" :key="idx">
              <span class="tip-bullet">•</span>
              {{ tip }}
            </li>
          </ul>
        </div>
      </div>
    </BaseSection>

    <BaseSection title="饮食注意事项">
      <div class="warning-list">
        <div class="warning-item warning-danger">
          <span class="warning-icon">⚠️</span>
          <div>
            <h4>危险食物</h4>
            <p>巧克力、葡萄、洋葱、大蒜、木糖醇等对宠物有毒，严禁喂食！</p>
          </div>
        </div>
        <div class="warning-item warning-warning">
          <span class="warning-icon">💡</span>
          <div>
            <h4>人类食物</h4>
            <p>避免喂食高盐、高油、辛辣的人类食物，容易导致宠物肠胃问题。</p>
          </div>
        </div>
        <div class="warning-item warning-info">
          <span class="warning-icon">ℹ️</span>
          <div>
            <h4>特殊需求</h4>
            <p>幼宠、老年宠物和怀孕宠物有特殊营养需求，请咨询兽医选择合适粮食。</p>
          </div>
        </div>
      </div>
    </BaseSection>
  </div>
</template>

<style scoped>
.food-guide-view {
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
  background: #fff;
  border-radius: 16px;
  padding: 28px;
  border: 1px solid var(--color-border);
  transition: all 0.3s;
}
.tip-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}
.tip-card.tip-highlight {
  border-color: var(--color-accent);
  background: linear-gradient(135deg, rgba(245, 165, 36, 0.05) 0%, rgba(245, 165, 36, 0.02) 100%);
}

.tip-icon {
  font-size: 40px;
  margin-bottom: 16px;
}
.tip-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 12px;
}
.tip-desc {
  font-size: 14px;
  line-height: 1.7;
  color: #666;
}

/* 宠物饮食指南 */
.pet-guide-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
.pet-guide-card {
  background: #fff;
  border-radius: 16px;
  padding: 28px;
  border: 1px solid var(--color-border);
}
.pet-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 2px solid var(--color-border);
}
.pet-icon {
  font-size: 36px;
}
.pet-header h3 {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
}
.pet-tips {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.pet-tips li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: #555;
  line-height: 1.6;
}
.tip-bullet {
  color: var(--color-primary);
  font-weight: 700;
  font-size: 18px;
}

/* 警告列表 */
.warning-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.warning-item {
  display: flex;
  gap: 16px;
  padding: 20px;
  border-radius: 12px;
  border-left: 4px solid;
}
.warning-danger {
  background: rgba(245, 72, 72, 0.05);
  border-color: #f54848;
}
.warning-warning {
  background: rgba(245, 165, 36, 0.05);
  border-color: var(--color-accent);
}
.warning-info {
  background: rgba(47, 143, 107, 0.05);
  border-color: var(--color-primary);
}
.warning-icon {
  font-size: 28px;
  flex-shrink: 0;
}
.warning-item h4 {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 6px;
}
.warning-item p {
  font-size: 14px;
  color: #666;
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
  .pet-guide-grid {
    grid-template-columns: 1fr;
  }
}
</style>
