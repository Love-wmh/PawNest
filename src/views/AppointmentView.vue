<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppointmentStore } from '@/stores/appointmentStore'
import AppointmentForm from '@/components/AppointmentForm.vue'
import BaseSection from '@/components/BaseSection.vue'

const appointmentStore = useAppointmentStore()

const handleDelete = (id: number) => {
  appointmentStore.removeAppointment(id)
}

onMounted(() => {
  console.log('预约页面已加载')
})
</script>

<template>
  <div class="appointment-view">
    <div class="appointment-container">
      <!-- 左侧说明 -->
      <div class="info-card">
        <h2 class="info-title">宠物服务预约</h2>
        <p class="info-desc">为您的爱宠预约专业贴心的服务</p>
        <div class="info-features">
          <div class="feature-item">
            <el-icon class="feature-icon" :size="28"><Scissor /></el-icon>
            <div>
              <h4>宠物洗护</h4>
              <p>专业清洁护理，让爱宠焕然一新</p>
            </div>
          </div>
          <div class="feature-item">
            <el-icon class="feature-icon" :size="28"><Present /></el-icon>
            <div>
              <h4>宠物美容</h4>
              <p>时尚造型设计，展现宠物魅力</p>
            </div>
          </div>
          <div class="feature-item">
            <el-icon class="feature-icon" :size="28"><House /></el-icon>
            <div>
              <h4>宠物寄养</h4>
              <p>24小时贴心照料，安心出行</p>
            </div>
          </div>
          <div class="feature-item">
            <el-icon class="feature-icon" :size="28"><FirstAidKit /></el-icon>
            <div>
              <h4>健康咨询</h4>
              <p>专业兽医在线解答健康问题</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧表单 -->
      <div class="form-wrapper">
        <AppointmentForm />
      </div>
    </div>

    <!-- 预约记录 -->
    <BaseSection
      v-if="appointmentStore.appointments.length > 0"
      title="我的预约"
      subtitle="查看您的预约记录"
    >
      <div class="record-list">
        <div
          v-for="apt in appointmentStore.appointments"
          :key="apt.id"
          class="record-card"
        >
          <div class="record-header">
            <h4>{{ apt.petName }}</h4>
            <el-button type="danger" size="small" text @click="handleDelete(apt.id)">
              删除
            </el-button>
          </div>
          <div class="record-body">
            <div class="record-item">
              <span class="label">宠物类型</span>
              <span class="value">{{ apt.petType }}</span>
            </div>
            <div class="record-item">
              <span class="label">服务类型</span>
              <span class="value">{{ apt.serviceType }}</span>
            </div>
            <div class="record-item">
              <span class="label">预约日期</span>
              <span class="value">{{ apt.date }}</span>
            </div>
            <div class="record-item">
              <span class="label">联系电话</span>
              <span class="value">{{ apt.phone }}</span>
            </div>
            <div class="record-item" v-if="apt.remark">
              <span class="label">备注</span>
              <span class="value">{{ apt.remark }}</span>
            </div>
          </div>
          <div class="record-footer">
            <span class="create-time">提交时间：{{ apt.createTime }}</span>
          </div>
        </div>
      </div>
    </BaseSection>
  </div>
</template>

<style scoped>
.appointment-view {
  padding: 40px 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.appointment-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin-bottom: 48px;
}

/* 左侧说明 */
.info-card {
  background: hsl(var(--primary));
  border-radius: var(--radius);
  padding: 40px;
  color: hsl(var(--primary-foreground));
}
.info-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 12px;
}
.info-desc {
  font-size: 15px;
  opacity: 0.9;
  margin-bottom: 32px;
}
.info-features {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.feature-item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}
.feature-icon {
  font-size: 28px;
  flex-shrink: 0;
}
.feature-item h4 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}
.feature-item p {
  font-size: 13px;
  opacity: 0.85;
}

/* 右侧表单 */
.form-wrapper {
  background: hsl(var(--card));
  border-radius: var(--radius);
  padding: 32px;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

/* 预约记录 */
.record-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.record-card {
  background: hsl(var(--card));
  border-radius: var(--radius);
  padding: 20px;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  transition: all 0.2s;
}
.record-card:hover {
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
}
.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid hsl(var(--border));
}
.record-header h4 {
  font-size: 18px;
  font-weight: 600;
  color: hsl(var(--foreground));
}
.record-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 16px;
}
.record-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.record-item .label {
  font-size: 12px;
  color: hsl(var(--muted-foreground));
}
.record-item .value {
  font-size: 14px;
  color: hsl(var(--foreground));
  font-weight: 500;
}
.record-footer {
  padding-top: 12px;
  border-top: 1px solid hsl(var(--border));
}
.create-time {
  font-size: 12px;
  color: hsl(var(--muted-foreground));
}

@media (max-width: 768px) {
  .appointment-container {
    grid-template-columns: 1fr;
  }
  .record-list {
    grid-template-columns: 1fr;
  }
  .record-body {
    grid-template-columns: 1fr;
  }
}
</style>
