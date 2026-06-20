<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useAppointmentStore } from '@/stores/appointmentStore'
import { ElMessage } from 'element-plus'

const appointmentStore = useAppointmentStore()

const form = reactive({
  petName: '',
  petType: '',
  serviceType: '',
  date: '',
  phone: '',
  remark: ''
})

const errors = reactive({
  petName: '',
  petType: '',
  serviceType: '',
  date: '',
  phone: ''
})

const petTypeOptions = ['猫', '狗', '兔子', '仓鼠', '其他']
const serviceTypeOptions = ['宠物洗护', '宠物美容', '宠物寄养', '健康咨询']

const validatePhone = (phone: string) => {
  return /^1[3-9]\d{9}$/.test(phone)
}

const validate = (): boolean => {
  let valid = true
  errors.petName = ''
  errors.petType = ''
  errors.serviceType = ''
  errors.date = ''
  errors.phone = ''

  if (!form.petName.trim()) {
    errors.petName = '请输入宠物昵称'
    valid = false
  }
  if (!form.petType) {
    errors.petType = '请选择宠物类型'
    valid = false
  }
  if (!form.serviceType) {
    errors.serviceType = '请选择服务类型'
    valid = false
  }
  if (!form.date) {
    errors.date = '请选择预约日期'
    valid = false
  }
  if (!form.phone.trim()) {
    errors.phone = '请输入联系电话'
    valid = false
  } else if (!validatePhone(form.phone)) {
    errors.phone = '请输入正确的11位手机号'
    valid = false
  }
  return valid
}

// 监听手机号变化实时校验
watch(() => form.phone, (val) => {
  if (val && !validatePhone(val)) {
    errors.phone = '请输入正确的11位手机号'
  } else {
    errors.phone = ''
  }
})

const handleSubmit = () => {
  if (!validate()) return

  appointmentStore.addAppointment({ ...form })
  ElMessage.success('预约提交成功！我们会尽快与您联系。')

  // 重置表单
  form.petName = ''
  form.petType = ''
  form.serviceType = ''
  form.date = ''
  form.phone = ''
  form.remark = ''
}

const handleDelete = (id: number) => {
  appointmentStore.removeAppointment(id)
  ElMessage.info('已删除该预约记录')
}
</script>

<template>
  <div class="appointment-form-wrapper">
    <div class="form-card">
      <h3 class="form-title">预约宠物服务</h3>
      <p class="form-desc">填写以下信息，为您爱宠预约贴心服务</p>
      <el-form :model="form" label-position="top" class="appointment-form">
        <el-form-item label="宠物昵称" :error="errors.petName">
          <el-input v-model="form.petName" placeholder="请输入宠物昵称" />
        </el-form-item>
        <el-form-item label="宠物类型" :error="errors.petType">
          <el-select v-model="form.petType" placeholder="请选择宠物类型" style="width: 100%">
            <el-option v-for="opt in petTypeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item label="服务类型" :error="errors.serviceType">
          <el-select v-model="form.serviceType" placeholder="请选择服务类型" style="width: 100%">
            <el-option v-for="opt in serviceTypeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item label="预约日期" :error="errors.date">
          <el-date-picker
            v-model="form.date"
            type="date"
            placeholder="请选择预约日期"
            style="width: 100%"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="联系电话" :error="errors.phone">
          <el-input v-model="form.phone" placeholder="请输入11位手机号" maxlength="11" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="如有特殊要求请备注（选填）" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="submit-btn" @click="handleSubmit">提交预约</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script lang="ts">
export default { name: 'AppointmentForm' }
</script>

<style scoped>
.appointment-form-wrapper {
  width: 100%;
}
.form-card {
  background: hsl(var(--card));
  border-radius: var(--radius);
  padding: 32px;
  border: 1px solid hsl(var(--border));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}
.form-title {
  font-size: 22px;
  font-weight: 700;
  color: hsl(var(--foreground));
  margin-bottom: 6px;
}
.form-desc {
  font-size: 14px;
  color: hsl(var(--muted-foreground));
  margin-bottom: 24px;
}
.submit-btn {
  width: 100%;
  height: 44px;
  font-size: 16px;
  font-weight: 600;
  background: hsl(var(--primary));
  border-color: hsl(var(--primary));
  border-radius: calc(var(--radius) - 2px);
  color: hsl(var(--primary-foreground));
}
.submit-btn:hover {
  background: hsl(var(--primary) / 0.9);
  border-color: hsl(var(--primary) / 0.9);
}
</style>
