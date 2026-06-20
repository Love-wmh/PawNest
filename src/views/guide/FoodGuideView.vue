<script setup lang="ts">
import { onMounted } from 'vue'

interface Nutrient {
  name: string
  role: string
  sources: string
}
interface LifeStage {
  stage: string
  ageRange: string
  focus: string
  points: string[]
}
interface PetDiet {
  pet: string
  feature: string
  points: string[]
}
interface FoodGroup {
  group: string
  items: { name: string; note: string }[]
}
interface FeedingRow {
  weight: string
  dogAmount: string
  catAmount: string
}
interface Supplement {
  name: string
  use: string
  caution: string
}

const nutrients: Nutrient[] = [
  {
    name: '优质蛋白',
    role: '构建肌肉、修复组织、参与免疫',
    sources: '鸡肉、鸭肉、鱼肉、牛肉、鸡蛋'
  },
  {
    name: '健康脂肪',
    role: '提供能量、维持皮肤与被毛健康',
    sources: '三文鱼油、亚麻籽、动物油脂'
  },
  {
    name: '必需脂肪酸',
    role: '促进脑部发育与抗炎',
    sources: 'Omega-3 鱼油、海藻油'
  },
  {
    name: '碳水化合物',
    role: '提供日常活动能量',
    sources: '薯类、燕麦、糙米（猫咪为辅）'
  },
  {
    name: '膳食纤维',
    role: '促进肠道蠕动、改善便秘',
    sources: '南瓜、燕麦、苹果（去籽）、胡萝卜'
  },
  {
    name: '维生素与矿物质',
    role: '维持代谢、骨骼与免疫功能',
    sources: '深色蔬菜、内脏、专用复合补剂'
  }
]

const lifeStages: LifeStage[] = [
  {
    stage: '幼崽期',
    ageRange: '0 - 6 个月',
    focus: '高蛋白、高热量、易消化',
    points: [
      '选择幼宠专用奶糕或幼犬粮，颗粒小、易咀嚼',
      '每日 3-4 餐，定时定量，避免一次喂食过多',
      '幼猫 4 周龄可开始尝试离乳过渡',
      '充足饮水，配合羊奶粉补充营养'
    ]
  },
  {
    stage: '青年期',
    ageRange: '6 个月 - 2 岁',
    focus: '营养均衡、控制体型',
    points: [
      '过渡到成犬/成猫粮，7 天渐进换粮',
      '按品种与活动量调整喂食量，避免过肥',
      '可适量添加优质罐头或自制辅食',
      '注意控制零食摄入，不超过日粮 10%'
    ]
  },
  {
    stage: '成年期',
    ageRange: '2 - 7 岁',
    focus: '稳定能量、维持健康',
    points: [
      '固定品牌与喂食量，建立规律作息',
      '按体重与体态评分（BCS）调整份量',
      '关注泌尿与消化健康，必要时使用功能性粮',
      '每年至少一次血液检查，评估营养状况'
    ]
  },
  {
    stage: '老年期',
    ageRange: '7 岁以上',
    focus: '低脂低盐、关节与肾脏支持',
    points: [
      '切换为老年专用粮，关注蛋白品质而非总量',
      '减少磷、钠摄入，保护肾脏与心血管',
      '增加 Omega-3 与葡萄糖胺摄入',
      '少量多餐，提供易咀嚼的食物形态'
    ]
  }
]

const petDiets: PetDiet[] = [
  {
    pet: '猫咪',
    feature: '严格的肉食动物，对蛋白与牛磺酸需求高',
    points: [
      '蛋白来源需以动物性蛋白为主，植物蛋白难以满足',
      '牛磺酸缺乏会导致视网膜与心肌病变，需从肉类获取',
      '对甜味无明显感知，应避免高糖食物',
      '饮水量普遍不足，建议增加湿粮比例或流动水'
    ]
  },
  {
    pet: '狗狗',
    feature: '杂食性动物，能消化部分植物性食物',
    points: [
      '可适度摄入蔬菜与谷物作为纤维来源',
      '大型犬幼犬期需控制钙磷比，避免发育过快',
      '部分犬种易过敏，需关注谷物或特定蛋白反应',
      '进食速度快，建议使用慢食碗防止胃扭转'
    ]
  }
]

const foodGroups: FoodGroup[] = [
  {
    group: '推荐食材',
    items: [
      { name: '鸡胸肉', note: '高蛋白低脂，易消化，是优质主蛋白源' },
      { name: '三文鱼', note: '富含 Omega-3，有助于毛发与关节健康' },
      { name: '南瓜', note: '含可溶性纤维，有助于缓解腹泻与便秘' },
      { name: '蓝莓', note: '抗氧化能力强，可作为小份量零食' },
      { name: '胡萝卜', note: '富含 β-胡萝卜素，需切碎或蒸熟' },
      { name: '红薯', note: '低升糖碳水化合物，可作为能量补充' }
    ]
  },
  {
    group: '限制食材',
    items: [
      { name: '生鸡蛋', note: '可能含沙门氏菌，且影响生物素吸收' },
      { name: '动物内脏', note: '营养丰富但维生素 A 易过量，每周不超过 1-2 次' },
      { name: '牛奶', note: '多数宠物有乳糖不耐受，可改喂羊奶' },
      { name: '高脂肉类', note: '如肥肉、培根，长期食用易致胰腺炎' },
      { name: '海鲜贝类', note: '部分宠物可能过敏，且易携带寄生虫' }
    ]
  },
  {
    group: '禁忌食物',
    items: [
      { name: '巧克力与咖啡因', note: '可可碱会导致心率异常，严重可致死' },
      { name: '葡萄与葡萄干', note: '可能引发急性肾衰竭' },
      { name: '洋葱与大蒜', note: '破坏红细胞，导致溶血性贫血' },
      { name: '木糖醇', note: '常见于无糖口香糖，会造成血糖骤降与肝损伤' },
      { name: '酒精与葡萄柚', note: '酒精中毒风险高，葡萄柚干扰药物代谢' },
      { name: '禽类骨头', note: '煮熟后易碎裂，可能划伤消化道' }
    ]
  }
]

const feedingTable: FeedingRow[] = [
  { weight: '1 - 3 kg', dogAmount: '55 - 110 g / 日', catAmount: '30 - 55 g / 日' },
  { weight: '3 - 5 kg', dogAmount: '110 - 165 g / 日', catAmount: '55 - 80 g / 日' },
  { weight: '5 - 10 kg', dogAmount: '165 - 280 g / 日', catAmount: '80 - 130 g / 日' },
  { weight: '10 - 20 kg', dogAmount: '280 - 470 g / 日', catAmount: '130 - 200 g / 日' },
  { weight: '20 - 30 kg', dogAmount: '470 - 630 g / 日', catAmount: '200 - 260 g / 日' },
  { weight: '30 kg 以上', dogAmount: '630 g+ / 日', catAmount: '需咨询兽医' }
]

const faqs = [
  {
    q: '幼宠一天应该喂几次？',
    a: '2 月龄以下每日 4-5 次，3-4 月龄每日 3-4 次，6 月龄后逐步过渡到每日 2 次。'
  },
  {
    q: '如何判断喂食量是否合适？',
    a: '观察体态评分（BCS）：从上方看有腰线、肋骨可触及但不明显凸出为理想。'
  },
  {
    q: '可以长期喂自制饭吗？',
    a: '可以，但需在专业营养师指导下配比钙磷、维生素与微量元素，长期单一套餐易致营养失衡。'
  },
  {
    q: '猫咪不爱喝水怎么办？',
    a: '可使用流动饮水机、多个水源点、增加湿粮比例或在饮水中加少量低盐肉汤。'
  },
  {
    q: '换粮时需要怎么做？',
    a: '建议 7 天过渡：第 1-2 天 25% 新粮，第 3-4 天 50%，第 5-6 天 75%，第 7 天完全替换。'
  },
  {
    q: '零食的合理比例是多少？',
    a: '零食热量应控制在日粮总热量的 10% 以内，避免影响正餐食欲与营养均衡。'
  }
]

const supplements: Supplement[] = [
  {
    name: '鱼油（Omega-3）',
    use: '改善皮肤与毛发质量，支持关节与心血管健康',
    caution: '选择宠物专用配方，剂量按体重计算，避免变质'
  },
  {
    name: '葡萄糖胺',
    use: '维护关节软骨，缓解中大型犬关节退化',
    caution: '起效较慢，需持续 4-8 周观察效果'
  },
  {
    name: '益生菌',
    use: '调节肠道菌群，缓解软便与应激性腹泻',
    caution: '选用宠物专用菌株，避免含木糖醇或高糖配方'
  },
  {
    name: '复合维生素',
    use: '补充日常饮食中可能缺乏的微量营养素',
    caution: '不可与含相同成分的处方粮叠加，防止过量'
  },
  {
    name: '牛磺酸',
    use: '猫咪必需氨基酸，犬类一般可自行合成',
    caution: '如喂自制猫粮，必须额外补充牛磺酸'
  },
  {
    name: '卵磷脂',
    use: '促进毛发健康，减少掉毛',
    caution: '需长期使用，短期内效果不明显'
  }
]

onMounted(() => {
  console.log('饮食建议页面已加载')
})
</script>

<template>
  <article class="food-guide">
    <header class="page-header">
      <h2>宠物饮食建议</h2>
      <p>从基础营养到具体喂食方案的系统性饮食指南，帮助您根据年龄、品种与健康状态科学搭配。</p>
    </header>

    <!-- 六大营养素 -->
    <section class="block">
      <div class="block-head">
        <h3>六大核心营养素</h3>
        <p>理解每种营养素的作用，有助于更科学地挑选主粮与辅食。</p>
      </div>
      <div class="nutrient-table">
        <div class="nutrient-row nutrient-head">
          <div>营养素</div>
          <div>主要作用</div>
          <div>常见来源</div>
        </div>
        <div v-for="item in nutrients" :key="item.name" class="nutrient-row">
          <div class="nutrient-name">{{ item.name }}</div>
          <div>{{ item.role }}</div>
          <div>{{ item.sources }}</div>
        </div>
      </div>
    </section>

    <!-- 分阶段饮食 -->
    <section class="block">
      <div class="block-head">
        <h3>分阶段饮食方案</h3>
        <p>不同生命阶段的营养需求与喂食策略差异显著，按阶段调整最为有效。</p>
      </div>
      <div class="stage-grid">
        <div v-for="stage in lifeStages" :key="stage.stage" class="stage-card">
          <div class="stage-head">
            <span class="stage-name">{{ stage.stage }}</span>
            <span class="stage-age">{{ stage.ageRange }}</span>
          </div>
          <div class="stage-focus">
            <span class="focus-label">阶段重点</span>
            <span class="focus-text">{{ stage.focus }}</span>
          </div>
          <ul class="stage-list">
            <li v-for="(point, idx) in stage.points" :key="idx">{{ point }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 犬猫饮食对比 -->
    <section class="block">
      <div class="block-head">
        <h3>犬猫饮食特征对比</h3>
        <p>猫咪是严格的肉食动物，狗狗则是杂食性动物，配餐思路有本质差异。</p>
      </div>
      <div class="pet-grid">
        <div v-for="pet in petDiets" :key="pet.pet" class="pet-card">
          <div class="pet-head">
            <h4>{{ pet.pet }}饮食</h4>
            <p class="pet-feature">{{ pet.feature }}</p>
          </div>
          <ul>
            <li v-for="(point, idx) in pet.points" :key="idx">{{ point }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 食材分类 -->
    <section class="block">
      <div class="block-head">
        <h3>食材分类速查</h3>
        <p>在合理范围内搭配食材，兼顾营养多样性与安全性。</p>
      </div>
      <div class="food-grid">
        <div v-for="group in foodGroups" :key="group.group" class="food-card" :class="'food-card--' + group.group">
          <div class="food-head">
            <h4>{{ group.group }}</h4>
            <span class="food-count">{{ group.items.length }} 类</span>
          </div>
          <ul>
            <li v-for="(item, idx) in group.items" :key="idx">
              <span class="food-name">{{ item.name }}</span>
              <span class="food-note">{{ item.note }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 喂食量参考 -->
    <section class="block">
      <div class="block-head">
        <h3>每日喂食量参考表</h3>
        <p>以下为成年健康犬猫的参考喂食量，需根据体型、活动量与体态评分酌情调整。</p>
      </div>
      <div class="feeding-table">
        <div class="feed-row feed-head">
          <div>体重范围</div>
          <div>犬 · 推荐日粮</div>
          <div>猫 · 推荐日粮</div>
        </div>
        <div v-for="row in feedingTable" :key="row.weight" class="feed-row">
          <div class="feed-weight">{{ row.weight }}</div>
          <div>{{ row.dogAmount }}</div>
          <div>{{ row.catAmount }}</div>
        </div>
      </div>
      <p class="table-foot">数值按干粮计算，罐头需按 25% 干物质折算并相应减少干粮量。</p>
    </section>

    <!-- 常见饮食问题 -->
    <section class="block">
      <div class="block-head">
        <h3>常见饮食问题解答</h3>
        <p>养宠过程中高频出现的饮食疑问，帮助您避开常见误区。</p>
      </div>
      <div class="faq-list">
        <div v-for="(item, idx) in faqs" :key="idx" class="faq-item">
          <div class="faq-q">
            <span class="faq-label">问</span>
            <span>{{ item.q }}</span>
          </div>
          <div class="faq-a">
            <span class="faq-label">答</span>
            <span>{{ item.a }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 营养补充 -->
    <section class="block">
      <div class="block-head">
        <h3>常用营养补充剂</h3>
        <p>补充剂应建立在主粮基础之上，使用前建议咨询兽医。</p>
      </div>
      <div class="supplement-grid">
        <div v-for="item in supplements" :key="item.name" class="supplement-card">
          <h4>{{ item.name }}</h4>
          <div class="supplement-line">
            <span class="sup-label">作用</span>
            <span>{{ item.use }}</span>
          </div>
          <div class="supplement-line">
            <span class="sup-label">注意</span>
            <span>{{ item.caution }}</span>
          </div>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.food-guide {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.page-header {
  border-bottom: 1px solid hsl(var(--border));
  padding-bottom: 20px;
}
.page-header h2 {
  font-size: 24px;
  font-weight: 700;
  color: hsl(var(--foreground));
  margin-bottom: 6px;
  letter-spacing: -0.01em;
}
.page-header p {
  font-size: 14px;
  color: hsl(var(--muted-foreground));
  line-height: 1.6;
  max-width: 720px;
}

.block {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.block-head h3 {
  font-size: 19px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 4px;
}
.block-head p {
  font-size: 14px;
  color: hsl(var(--muted-foreground));
  line-height: 1.6;
}

/* 营养素表格 */
.nutrient-table {
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  overflow: hidden;
}
.nutrient-row {
  display: grid;
  grid-template-columns: 140px 1fr 1.2fr;
  font-size: 13.5px;
  color: hsl(var(--foreground));
}
.nutrient-row > div {
  padding: 12px 18px;
  border-top: 1px solid hsl(var(--border));
  line-height: 1.6;
}
.nutrient-head {
  background: hsl(var(--accent) / 0.4);
  font-size: 12px;
  font-weight: 600;
  color: hsl(var(--muted-foreground));
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.nutrient-head > div {
  border-top: none;
  padding-top: 12px;
  padding-bottom: 12px;
}
.nutrient-row:not(.nutrient-head):hover {
  background: hsl(var(--accent) / 0.25);
}
.nutrient-name {
  font-weight: 600;
  color: hsl(var(--foreground));
}

/* 分阶段 */
.stage-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.stage-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 20px 22px;
}
.stage-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid hsl(var(--border));
}
.stage-name {
  font-size: 16px;
  font-weight: 600;
  color: hsl(var(--foreground));
}
.stage-age {
  font-size: 12px;
  color: hsl(var(--muted-foreground));
  font-variant-numeric: tabular-nums;
}
.stage-focus {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 13px;
}
.focus-label {
  font-size: 11px;
  font-weight: 600;
  color: hsl(var(--muted-foreground));
  letter-spacing: 0.05em;
  text-transform: uppercase;
  flex-shrink: 0;
}
.focus-text {
  color: hsl(var(--foreground));
  font-weight: 500;
}
.stage-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.stage-list li {
  position: relative;
  padding-left: 16px;
  font-size: 13px;
  line-height: 1.7;
  color: hsl(var(--muted-foreground));
}
.stage-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: hsl(var(--primary));
  opacity: 0.6;
}

/* 犬猫饮食 */
.pet-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.pet-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 20px 22px;
}
.pet-head {
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid hsl(var(--border));
}
.pet-head h4 {
  font-size: 16px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 4px;
}
.pet-feature {
  font-size: 13px;
  color: hsl(var(--muted-foreground));
  line-height: 1.6;
}
.pet-card ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pet-card li {
  position: relative;
  padding-left: 16px;
  font-size: 13px;
  line-height: 1.7;
  color: hsl(var(--muted-foreground));
}
.pet-card li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: hsl(var(--primary));
  opacity: 0.6;
}

/* 食材分类 */
.food-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.food-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.food-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid hsl(var(--border));
}
.food-head h4 {
  font-size: 15px;
  font-weight: 600;
  color: hsl(var(--foreground));
}
.food-count {
  font-size: 11px;
  color: hsl(var(--muted-foreground));
  font-variant-numeric: tabular-nums;
}
.food-card ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.food-card li {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.food-name {
  font-size: 13.5px;
  font-weight: 600;
  color: hsl(var(--foreground));
}
.food-note {
  font-size: 12.5px;
  line-height: 1.6;
  color: hsl(var(--muted-foreground));
}
.food-card--推荐食材 .food-name::before {
  content: '✓ ';
  color: hsl(var(--primary));
  font-weight: 700;
}
.food-card--限制食材 .food-name::before {
  content: '! ';
  color: hsl(var(--muted-foreground));
  font-weight: 700;
}
.food-card--禁忌食物 .food-name::before {
  content: '✕ ';
  color: hsl(var(--destructive));
  font-weight: 700;
}

/* 喂食量表 */
.feeding-table {
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  overflow: hidden;
}
.feed-row {
  display: grid;
  grid-template-columns: 1fr 1.2fr 1.2fr;
  font-size: 13.5px;
  color: hsl(var(--foreground));
}
.feed-row > div {
  padding: 12px 18px;
  border-top: 1px solid hsl(var(--border));
  font-variant-numeric: tabular-nums;
}
.feed-head {
  background: hsl(var(--accent) / 0.4);
  font-size: 12px;
  font-weight: 600;
  color: hsl(var(--muted-foreground));
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.feed-head > div {
  border-top: none;
}
.feed-row:not(.feed-head):hover {
  background: hsl(var(--accent) / 0.25);
}
.feed-weight {
  font-weight: 600;
  color: hsl(var(--foreground));
}
.table-foot {
  font-size: 12.5px;
  color: hsl(var(--muted-foreground));
  margin-top: 10px;
  line-height: 1.6;
}

/* FAQ */
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.faq-item {
  display: grid;
  grid-template-columns: 1fr;
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 14px 18px;
  gap: 8px;
}
.faq-q,
.faq-a {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13.5px;
  line-height: 1.7;
}
.faq-q {
  color: hsl(var(--foreground));
  font-weight: 500;
}
.faq-a {
  color: hsl(var(--muted-foreground));
  padding-top: 6px;
  border-top: 1px dashed hsl(var(--border));
}
.faq-label {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 4px;
  background: hsl(var(--accent) / 0.5);
  color: hsl(var(--foreground));
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
.faq-a .faq-label {
  background: hsl(var(--primary) / 0.15);
}

/* 营养补充 */
.supplement-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.supplement-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 18px 20px;
}
.supplement-card h4 {
  font-size: 15px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid hsl(var(--border));
}
.supplement-line {
  display: flex;
  gap: 8px;
  font-size: 12.5px;
  line-height: 1.6;
  color: hsl(var(--muted-foreground));
  margin-bottom: 6px;
}
.supplement-line:last-child {
  margin-bottom: 0;
}
.sup-label {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 600;
  color: hsl(var(--muted-foreground));
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding-top: 2px;
}

@media (max-width: 1024px) {
  .food-grid,
  .supplement-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 768px) {
  .food-guide {
    gap: 40px;
  }
  .stage-grid,
  .pet-grid,
  .food-grid,
  .supplement-grid {
    grid-template-columns: 1fr;
  }
  .nutrient-row,
  .feed-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .nutrient-row > div,
  .feed-row > div {
    border-top: none;
    border-bottom: 1px solid hsl(var(--border));
    padding: 8px 18px;
  }
  .nutrient-row > div:first-child,
  .feed-row > div:first-child {
    padding-top: 14px;
    border-top: none;
  }
  .nutrient-row > div:last-child,
  .feed-row > div:last-child {
    border-bottom: none;
    padding-bottom: 14px;
  }
}
</style>
