<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppointmentStore } from '@/stores/appointmentStore'
import AppointmentForm from '@/components/AppointmentForm.vue'
import BaseSection from '@/components/BaseSection.vue'

const appointmentStore = useAppointmentStore()

const services = [
  { title: '宠物洗护', desc: '基础清洁、毛发护理、耳部清洁', icon: 'Scissor' },
  { title: '宠物美容', desc: '造型修剪、指甲护理、整体整理', icon: 'MagicStick' },
  { title: '宠物寄养', desc: '日间看护、短期寄养、状态记录', icon: 'House' },
  { title: '健康咨询', desc: '日常护理建议与异常情况判断', icon: 'FirstAidKit' }
]

const handleDelete = (id: number) => {
  appointmentStore.removeAppointment(id)
}

onMounted(() => {
  console.log('预约页面已加载')
})
</script>

<template>
  <div class="appointment-view page-shell">
    <section class="appointment-hero">
      <div class="hero-copy">
        <span>Services</span>
        <h1>把服务预约做得更直接</h1>
        <p>洗护、美容、寄养和健康咨询集中在一个清爽页面里，提交后记录会留在本页。</p>
      </div>
      <div class="hero-image">
        <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=760&h=460&fit=crop" alt="宠物服务预约" />
      </div>
    </section>

    <section class="appointment-layout">
      <aside class="service-panel">
        <h2>可预约服务</h2>
        <div class="service-list">
          <div v-for="item in services" :key="item.title" class="service-item">
            <el-icon>
              <component :is="item.icon" />
            </el-icon>
            <div>
              <strong>{{ item.title }}</strong>
              <span>{{ item.desc }}</span>
            </div>
          </div>
        </div>
      </aside>

      <AppointmentForm />
    </section>

    <BaseSection v-if="appointmentStore.appointments.length > 0" title="我的预约" subtitle="已提交的本地预约记录">
      <div class="record-list">
        <article v-for="apt in appointmentStore.appointments" :key="apt.id" class="record-card">
          <div class="record-top">
            <div>
              <span>{{ apt.serviceType }}</span>
              <h3>{{ apt.petName }}</h3>
            </div>
            <button @click="handleDelete(apt.id)">删除</button>
          </div>
          <dl>
            <div>
              <dt>宠物类型</dt>
              <dd>{{ apt.petType }}</dd>
            </div>
            <div>
              <dt>预约日期</dt>
              <dd>{{ apt.date }}</dd>
            </div>
            <div>
              <dt>联系电话</dt>
              <dd>{{ apt.phone }}</dd>
            </div>
            <div v-if="apt.remark">
              <dt>备注</dt>
              <dd>{{ apt.remark }}</dd>
            </div>
          </dl>
          <p>提交时间：{{ apt.createTime }}</p>
        </article>
      </div>
    </BaseSection>
  </div>
</template>

<style scoped>
.appointment-hero {
  min-height: 260px;
  display: grid;
  grid-template-columns: 0.9fr 1fr;
  overflow: hidden;
  border-radius: 16px;
  background: hsl(var(--primary));
  color: white;
}

.hero-copy {
  padding: 44px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hero-copy span {
  color: hsl(var(--accent));
  font-size: 12px;
  font-weight: 950;
  text-transform: uppercase;
}

.hero-copy h1 {
  margin-top: 8px;
  font-size: 38px;
  line-height: 1.12;
  font-weight: 950;
}

.hero-copy p {
  margin-top: 14px;
  max-width: 420px;
  color: rgb(255 255 255 / 0.86);
  line-height: 1.7;
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.appointment-layout {
  margin-top: 28px;
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

.service-panel {
  position: sticky;
  top: 134px;
  padding: 24px;
  background: white;
  border: 1px solid hsl(var(--border));
  border-radius: 16px;
  box-shadow: 0 12px 30px rgb(27 54 96 / 0.08);
}

.service-panel h2 {
  font-size: 22px;
  font-weight: 950;
  margin-bottom: 18px;
}

.service-list {
  display: grid;
  gap: 12px;
}

.service-item {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 14px;
  border-radius: 14px;
  background: hsl(var(--background));
}

.service-item .el-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: hsl(var(--secondary));
  color: hsl(var(--primary));
  font-size: 22px;
}

.service-item div {
  display: grid;
  gap: 3px;
}

.service-item strong {
  font-size: 15px;
  font-weight: 950;
}

.service-item span {
  color: hsl(var(--muted-foreground));
  font-size: 13px;
}

.record-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.record-card {
  padding: 20px;
  border-radius: 16px;
  background: white;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 10px 24px rgb(27 54 96 / 0.07);
}

.record-top {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.record-top span {
  color: hsl(var(--primary));
  font-size: 12px;
  font-weight: 950;
}

.record-top h3 {
  margin-top: 3px;
  font-size: 22px;
  font-weight: 950;
}

.record-top button {
  height: 34px;
  padding: 0 14px;
  border: 1px solid hsl(var(--border));
  border-radius: 999px;
  background: white;
  color: hsl(var(--destructive));
  font-weight: 800;
  cursor: pointer;
}

dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

dt {
  color: hsl(var(--muted-foreground));
  font-size: 12px;
}

dd {
  margin-top: 3px;
  color: hsl(var(--foreground));
  font-size: 14px;
  font-weight: 800;
}

.record-card p {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid hsl(var(--border));
  color: hsl(var(--muted-foreground));
  font-size: 12px;
}

@media (max-width: 900px) {
  .appointment-hero,
  .appointment-layout {
    grid-template-columns: 1fr;
  }

  .service-panel {
    position: static;
  }
}

@media (max-width: 640px) {
  .hero-copy {
    padding: 30px 24px;
  }

  .hero-copy h1 {
    font-size: 30px;
  }

  .record-list,
  dl {
    grid-template-columns: 1fr;
  }
}
</style>
