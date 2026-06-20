<script setup lang="ts">
import { onMounted } from 'vue'

interface CareItem {
  title: string
  desc: string
  detail: string
}
interface AgeStage {
  stage: string
  ageRange: string
  points: string[]
}
interface SeasonItem {
  season: string
  title: string
  points: string[]
}
interface HealthSign {
  category: string
  signs: string[]
}
interface Misconception {
  myth: string
  truth: string
}
interface Emergency {
  title: string
  steps: string[]
}

const principles: CareItem[] = [
  {
    title: '清洁卫生',
    desc: '保持身体与生活环境清洁',
    detail: '定期梳理毛发与洗澡，及时清理耳道、肛门腺与脚底毛，每周清洗食盆、水盆与窝垫。'
  },
  {
    title: '均衡营养',
    desc: '提供科学搭配的饮食',
    detail: '根据品种、年龄、体重与活动量选择合适的主粮与辅食，避免长期单一饮食或过量投喂零食。'
  },
  {
    title: '规律运动',
    desc: '保证每日充足的活动量',
    detail: '幼宠少量多次，成年宠物每日 30-90 分钟互动运动，老年宠物以低强度散步为主。'
  },
  {
    title: '疫苗驱虫',
    desc: '建立完整的防疫体系',
    detail: '幼年阶段完成核心疫苗接种，成年后按周期接种加强针，体内外驱虫建议每月或每季度一次。'
  },
  {
    title: '口腔护理',
    desc: '预防牙结石与口腔疾病',
    detail: '每周刷牙 2-3 次，使用宠物专用牙膏与牙刷，配合洁齿零食或洁齿玩具辅助清洁。'
  },
  {
    title: '定期体检',
    desc: '早发现、早干预、早治疗',
    detail: '幼宠每半年一次，成年宠物每年一次，老年宠物每半年一次，包含血常规、生化与影像检查。'
  }
]

const ageStages: AgeStage[] = [
  {
    stage: '幼崽期',
    ageRange: '0 - 6 个月',
    points: [
      '按时完成多联疫苗与狂犬疫苗接种，建立免疫档案',
      '使用幼宠专用粮，每日 3-4 餐，少量多餐',
      '开始社会化训练，接触不同环境、人与动物',
      '定期称重并记录生长曲线，评估发育情况'
    ]
  },
  {
    stage: '青年期',
    ageRange: '6 个月 - 2 岁',
    points: [
      '过渡到成年犬/猫粮，过渡期建议 7 天渐进换粮',
      '建立稳定的作息与运动习惯',
      '完成绝育手术（建议 6-12 月龄评估）',
      '重视行为训练，纠正扑人、咬合等不良习惯'
    ]
  },
  {
    stage: '成年期',
    ageRange: '2 - 7 岁',
    points: [
      '保持规律饮食与运动，避免肥胖',
      '每年至少一次全面体检',
      '关注牙齿健康，定期洁牙',
      '观察精神状态与体重变化，及时调整喂养方案'
    ]
  },
  {
    stage: '老年期',
    ageRange: '7 岁以上',
    points: [
      '切换为老年专用粮，关注关节与肾脏支持',
      '每半年体检一次，重点关注心脏、肝肾功能',
      '提供更柔软的休息环境，避免剧烈跳跃',
      '增加陪伴时间，关注认知功能与情绪变化'
    ]
  }
]

const seasons: SeasonItem[] = [
  {
    season: '春',
    title: '换季防护',
    points: [
      '气温回暖，注意减少穿衣，避免捂热',
      '花粉与柳絮高发期，警惕过敏与皮肤问题',
      '增加户外活动量，做好驱虫与体外寄生虫防护',
      '定期梳理换毛，促进新毛生长'
    ]
  },
  {
    season: '夏',
    title: '防暑降温',
    points: [
      '避免正午高温时段外出，预防中暑',
      '保证充足饮水，可提供冰垫或风扇辅助降温',
      '长毛品种考虑适度修剪，但不建议剃光',
      '注意空调温度，避免室内外温差过大'
    ]
  },
  {
    season: '秋',
    title: '营养储备',
    points: [
      '气候适宜，是手术与体检的良好时机',
      '食欲恢复，可适当增加优质蛋白摄入',
      '做好入冬前的疫苗加强与驱虫工作',
      '关注干燥气候下的皮肤与呼吸道问题'
    ]
  },
  {
    season: '冬',
    title: '保暖防寒',
    points: [
      '短毛与小型犬可适当穿衣，避免长时间户外',
      '提供温暖、避风的休息区域，远离风口',
      '减少洗澡频率，洗后务必彻底吹干',
      '使用暖水袋或宠物专用电热毯时注意温度与安全'
    ]
  }
]

const healthSigns: HealthSign[] = [
  {
    category: '日常观察',
    signs: [
      '精神萎靡，反应迟钝，嗜睡',
      '食欲明显下降或废绝',
      '体重在短期内骤升或骤降',
      '被毛粗糙、脱落增多或出现斑秃'
    ]
  },
  {
    category: '消化系统',
    signs: [
      '持续呕吐或腹泻超过 24 小时',
      '粪便带血、黏液或颜色异常发黑',
      '便秘超过 3 天或排便困难',
      '腹部明显膨胀、触压敏感'
    ]
  },
  {
    category: '呼吸与循环',
    signs: [
      '持续咳嗽、气喘或呼吸急促',
      '牙龈苍白、发紫或牙结石严重',
      '运动不耐受，容易疲劳',
      '心率过快、过慢或节律不齐'
    ]
  },
  {
    category: '皮肤与五官',
    signs: [
      '频繁抓挠、舔咬身体某一部位',
      '耳道散发异味或分泌物增多',
      '眼睛出现脓性分泌物、眯眼',
      '皮肤出现红疹、结痂或脱毛'
    ]
  }
]

const dailyRoutine = [
  { time: '07:00', title: '晨起检查', desc: '观察精神、口腔与排泄情况，提供新鲜饮水' },
  { time: '08:00', title: '早餐喂食', desc: '根据体重与年龄投喂主粮，记录食量' },
  { time: '09:00', title: '晨间活动', desc: '散步或互动游戏 20-30 分钟' },
  { time: '12:00', title: '环境整理', desc: '清理粪便，更换饮用水，简单擦拭' },
  { time: '15:00', title: '下午互动', desc: '轻度训练或玩具陪伴，促进运动' },
  { time: '18:00', title: '晚餐喂食', desc: '控制进食速度，餐后避免剧烈运动' },
  { time: '20:00', title: '晚间散步', desc: '中等强度活动 30 分钟，帮助消化' },
  { time: '22:00', title: '睡前护理', desc: '梳毛、检查体表、准备安静休息环境' }
]

const misconceptions: Misconception[] = [
  {
    myth: '狗狗天生会游泳，可以直接丢进水里',
    truth: '并非所有犬种擅长水性，初次下水需循序渐进，并全程看护防止呛水。'
  },
  {
    myth: '猫不用遛，长期宅家没问题',
    truth: '猫咪需要环境丰容，包括爬架、玩具与互动时间，长期缺乏刺激可能引发行为问题。'
  },
  {
    myth: '剩菜剩饭喂宠物更营养',
    truth: '人类食物含盐含油较高，长期喂食会增加肾脏、皮肤与消化系统负担。'
  },
  {
    myth: '宠物不出门就不需要驱虫',
    truth: '主人鞋底、衣物与蚊虫均可携带寄生虫，建议仍按周期进行体内外驱虫。'
  },
  {
    myth: '宠物打喷嚏一定是感冒了',
    truth: '也可能由过敏、异物、犬瘟或鼻腔疾病引起，需结合其他症状综合判断。'
  }
]

const emergencies: Emergency[] = [
  {
    title: '误食有毒物品',
    steps: [
      '立即记录误食物品名称、剂量与时间',
      '不要自行催吐，先致电宠物医院',
      '携带包装或样本就诊，便于医生判断',
      '运输途中保持宠物安静、保暖'
    ]
  },
  {
    title: '外伤出血',
    steps: [
      '用清洁纱布按压伤口 5-10 分钟止血',
      '出血严重时使用临时绷带加压',
      '避免使用人用药物直接涂抹伤口',
      '尽快送医并联系医生评估是否需要缝合'
    ]
  },
  {
    title: '中暑',
    steps: [
      '移至阴凉通风处，用湿毛巾擦拭身体',
      '提供少量常温饮水，避免一次性大量饮水',
      '禁止使用冰水或冰块直接接触体表',
      '体温下降后仍需送医检查'
    ]
  },
  {
    title: '骨折或摔伤',
    steps: [
      '尽量让宠物保持原位，不要强行移动',
      '使用硬板或纸箱做临时担架',
      '安抚情绪，避免二次伤害',
      '立即送医进行影像检查'
    ]
  },
  {
    title: '抽搐发作',
    steps: [
      '移开周围尖锐物品，防止二次受伤',
      '保持环境安静与光线柔和',
      '不要将手指或物品放入口中',
      '记录发作时间与表现，就诊时提供给医生'
    ]
  },
  {
    title: '溺水',
    steps: [
      '立即将宠物从水中救出，倒挂排出呼吸道积水',
      '清理口腔与鼻腔分泌物',
      '检查呼吸与心跳，必要时进行心肺复苏',
      '即使恢复意识也需送医观察吸入性肺炎'
    ]
  }
]

onMounted(() => {
  console.log('护理指南页面已加载')
})
</script>

<template>
  <article class="care-guide">
    <header class="page-header">
      <h2>宠物护理指南</h2>
      <p>覆盖日常护理、阶段护理、季节护理与应急处理的完整知识体系，帮助您建立科学、稳定的养宠习惯。</p>
    </header>

    <!-- 核心护理原则 -->
    <section class="block">
      <div class="block-head">
        <h3>核心护理原则</h3>
        <p>健康养宠的六大基石，适用于不同品种与生命阶段。</p>
      </div>
      <div class="principle-grid">
        <div v-for="(item, idx) in principles" :key="idx" class="principle-card">
          <div class="principle-num">0{{ idx + 1 }}</div>
          <h4>{{ item.title }}</h4>
          <p class="principle-desc">{{ item.desc }}</p>
          <p class="principle-detail">{{ item.detail }}</p>
        </div>
      </div>
    </section>

    <!-- 分龄护理 -->
    <section class="block">
      <div class="block-head">
        <h3>分龄护理要点</h3>
        <p>不同生命阶段的护理重心差异较大，按阶段调整方案更有效。</p>
      </div>
      <div class="stage-grid">
        <div v-for="stage in ageStages" :key="stage.stage" class="stage-card">
          <div class="stage-head">
            <span class="stage-name">{{ stage.stage }}</span>
            <span class="stage-age">{{ stage.ageRange }}</span>
          </div>
          <ul class="stage-list">
            <li v-for="(point, idx) in stage.points" :key="idx">{{ point }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 季节护理 -->
    <section class="block">
      <div class="block-head">
        <h3>季节性护理重点</h3>
        <p>跟随季节变化调整护理策略，预防季节性常见问题。</p>
      </div>
      <div class="season-grid">
        <div v-for="item in seasons" :key="item.season" class="season-card">
          <div class="season-mark">{{ item.season }}</div>
          <h4>{{ item.title }}</h4>
          <ul>
            <li v-for="(point, idx) in item.points" :key="idx">{{ point }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 每日护理时间表 -->
    <section class="block">
      <div class="block-head">
        <h3>每日护理参考时间表</h3>
        <p>稳定的作息有助于建立宠物安全感，可根据实际作息微调。</p>
      </div>
      <div class="timeline">
        <div v-for="(item, idx) in dailyRoutine" :key="idx" class="timeline-item">
          <div class="time">{{ item.time }}</div>
          <div class="content">
            <div class="title">{{ item.title }}</div>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 健康监测 -->
    <section class="block">
      <div class="block-head">
        <h3>健康监测信号清单</h3>
        <p>出现以下任一异常，建议及时咨询专业兽医并安排检查。</p>
      </div>
      <div class="health-grid">
        <div v-for="group in healthSigns" :key="group.category" class="health-card">
          <h4>{{ group.category }}</h4>
          <ul>
            <li v-for="(sign, idx) in group.signs" :key="idx">{{ sign }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 常见误区 -->
    <section class="block">
      <div class="block-head">
        <h3>常见护理误区</h3>
        <p>破除流传较广的认知偏差，让爱宠少受不必要的伤害。</p>
      </div>
      <div class="myth-list">
        <div v-for="(item, idx) in misconceptions" :key="idx" class="myth-item">
          <div class="myth-side myth-side--wrong">
            <span class="myth-label">误区</span>
            <p>{{ item.myth }}</p>
          </div>
          <div class="myth-side myth-side--truth">
            <span class="myth-label">正解</span>
            <p>{{ item.truth }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 紧急情况处理 -->
    <section class="block">
      <div class="block-head">
        <h3>紧急情况处理</h3>
        <p>遇到以下情况时，请保持冷静并按步骤处理，同时尽快联系宠物医院。</p>
      </div>
      <div class="emergency-grid">
        <div v-for="item in emergencies" :key="item.title" class="emergency-card">
          <h4>{{ item.title }}</h4>
          <ol>
            <li v-for="(step, idx) in item.steps" :key="idx">{{ step }}</li>
          </ol>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.care-guide {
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

/* 核心护理原则 */
.principle-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.principle-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 20px;
  transition: border-color 0.15s;
}
.principle-card:hover {
  border-color: hsl(var(--primary) / 0.4);
}
.principle-num {
  font-size: 12px;
  font-weight: 600;
  color: hsl(var(--primary));
  letter-spacing: 0.05em;
  margin-bottom: 8px;
}
.principle-card h4 {
  font-size: 16px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 6px;
}
.principle-desc {
  font-size: 14px;
  color: hsl(var(--foreground));
  font-weight: 500;
  margin-bottom: 8px;
}
.principle-detail {
  font-size: 13px;
  line-height: 1.7;
  color: hsl(var(--muted-foreground));
}

/* 分龄护理 */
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
  margin-bottom: 12px;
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

/* 季节护理 */
.season-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
.season-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 18px;
}
.season-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: hsl(var(--accent) / 0.5);
  color: hsl(var(--foreground));
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 10px;
}
.season-card h4 {
  font-size: 15px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 10px;
}
.season-card ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.season-card li {
  font-size: 12.5px;
  line-height: 1.6;
  color: hsl(var(--muted-foreground));
}

/* 每日时间表 */
.timeline {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: hsl(var(--border));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  overflow: hidden;
}
.timeline-item {
  background: hsl(var(--card));
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.time {
  font-size: 12px;
  font-weight: 600;
  color: hsl(var(--primary));
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}
.timeline-item .title {
  font-size: 14px;
  font-weight: 600;
  color: hsl(var(--foreground));
}
.timeline-item p {
  font-size: 12.5px;
  line-height: 1.6;
  color: hsl(var(--muted-foreground));
}

/* 健康监测 */
.health-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.health-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 18px 20px;
}
.health-card h4 {
  font-size: 15px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid hsl(var(--border));
}
.health-card ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.health-card li {
  font-size: 13px;
  line-height: 1.6;
  color: hsl(var(--muted-foreground));
  position: relative;
  padding-left: 14px;
}
.health-card li::before {
  content: '·';
  position: absolute;
  left: 4px;
  color: hsl(var(--primary));
  font-weight: 700;
}

/* 误区对照 */
.myth-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.myth-item {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: hsl(var(--border));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  overflow: hidden;
}
.myth-side {
  background: hsl(var(--card));
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.myth-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.myth-side--wrong .myth-label {
  color: hsl(var(--muted-foreground));
}
.myth-side--truth .myth-label {
  color: hsl(var(--primary));
}
.myth-side p {
  font-size: 13.5px;
  line-height: 1.6;
  color: hsl(var(--foreground));
}

/* 紧急情况 */
.emergency-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.emergency-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-left: 3px solid hsl(var(--primary) / 0.5);
  border-radius: 8px;
  padding: 18px 20px;
}
.emergency-card h4 {
  font-size: 15px;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 10px;
}
.emergency-card ol {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  counter-reset: step;
}
.emergency-card li {
  counter-increment: step;
  position: relative;
  padding-left: 26px;
  font-size: 13px;
  line-height: 1.7;
  color: hsl(var(--muted-foreground));
}
.emergency-card li::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 1px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: hsl(var(--accent) / 0.6);
  color: hsl(var(--foreground));
  font-size: 11px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1024px) {
  .principle-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .season-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .timeline {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 768px) {
  .care-guide {
    gap: 40px;
  }
  .principle-grid,
  .stage-grid,
  .season-grid,
  .timeline,
  .health-grid,
  .emergency-grid {
    grid-template-columns: 1fr;
  }
  .myth-item {
    grid-template-columns: 1fr;
  }
  .timeline {
    grid-template-columns: 1fr;
  }
}
</style>
