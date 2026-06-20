<script setup lang="ts">
import { onMounted } from 'vue'
import BaseSection from '@/components/BaseSection.vue'

const foodTips = [
  {
    iconName: 'Apple',
    title: '优质蛋白',
    desc: '选择高蛋白、低脂肪的肉类，如鸡肉、鱼肉，为宠物提供充足能量。',
    highlight: true
  },
  {
    iconName: 'Cherry',
    title: '适量蔬菜',
    desc: '适当添加胡萝卜、南瓜等蔬菜，补充维生素和膳食纤维。',
    highlight: false
  },
  {
    iconName: 'DrinkingWater',
    title: '充足饮水',
    desc: '保证宠物随时有新鲜干净的饮用水，每天更换水源。',
    highlight: true
  },
  {
    iconName: 'CircleCloseFilled',
    title: '禁忌食物',
    desc: '避免喂食巧克力、葡萄、洋葱、大蒜等对宠物有害的食物。',
    highlight: true
  },
  {
    iconName: 'Timer',
    title: '定时定量',
    desc: '建立规律的喂食时间，成年宠物每天喂食1-2次，避免过量。',
    highlight: false
  },
  {
    iconName: 'Refresh',
    title: '换粮过渡',
    desc: '更换粮食时，采用7天过渡法，逐步混合新旧粮食，避免肠胃不适。',
    highlight: false
  }
]

const petFoodGuide = [
  {
    pet: '猫咪',
    iconName: 'Cat',
    tips: [
      '选择高蛋白猫粮，满足肉食需求',
      '适当补充牛磺酸，保护视力',
      '避免喂食牛奶，可选择羊奶',
      '控制零食量，防止肥胖'
    ]
  },
  {
    pet: '狗狗',
    iconName: 'Dog',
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
          <el-icon class="tip-icon" :size="40"><component :is="tip.iconName" /></el-icon>
          <h3 class="tip-title" v-highlight="tip.highlight">{{ tip.title }}</h3>
          <p class="tip-desc">{{ tip.desc }}</p>
        </div>
      </div>
    </BaseSection>

    <BaseSection title="不同宠物的饮食要点">
      <div class="pet-guide-grid">
        <div v-for="guide in petFoodGuide" :key="guide.pet" class="pet-guide-card">
          <div class="pet-header">
            <el-icon class="pet-icon" :size="36"><component :is="guide.iconName" /></el-icon>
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
          <el-icon class="warning-icon" :size="28"><WarningFilled /></el-icon>
          <div>
            <h4>危险食物</h4>
            <p>巧克力、葡萄、洋葱、大蒜、木糖醇等对宠物有毒，严禁喂食！</p>
          </div>
        </div>
        <div class="warning-item warning-warning">
          <el-icon class="warning-icon" :size="28"><Lightbulb /></el-icon>
          <div>
            <h4>人类食物</h4>
            <p>避免喂食高盐、高油、辛辣的人类食物，容易导致宠物肠胃问题。</p>
          </div>
        </div>
        <div class="warning-item warning-info">
          <el-icon class="warning-icon" :size="28"><InfoFilled /></el-icon>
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

/* 宠物饮食指南 */
.pet-guide-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
.pet-guide-card {
  background: hsl(var(--card));
  border-radius: var(--radius);
  padding: 28px;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.pet-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 2px solid hsl(var(--border));
}
.pet-icon {
  font-size: 36px;
}
.pet-header h3 {
  font-size: 20px;
  font-weight: 700;
  color: hsl(var(--foreground));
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
  color: hsl(var(--muted-foreground));
  line-height: 1.6;
}
.tip-bullet {
  color: hsl(var(--primary));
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
  border-radius: var(--radius);
  border-left: 4px solid;
  background: hsl(var(--card));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.warning-danger {
  background: hsl(var(--destructive) / 0.05);
  border-color: hsl(var(--destructive));
}
.warning-warning {
  background: hsl(var(--accent) / 0.05);
  border-color: hsl(var(--accent));
}
.warning-info {
  background: hsl(var(--primary) / 0.05);
  border-color: hsl(var(--primary));
}
.warning-icon {
  font-size: 28px;
  flex-shrink: 0;
}
.warning-item h4 {
  font-size: 16px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 6px;
}
.warning-item p {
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
  .pet-guide-grid {
    grid-template-columns: 1fr;
  }
}
</style>
