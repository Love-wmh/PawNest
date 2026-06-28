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

const validatePhone = (phone: string) => /^1[3-9]\d{9}$/.test(phone)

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

watch(() => form.phone, val => {
  errors.phone = val && !validatePhone(val) ? '请输入正确的11位手机号' : ''
})

const handleSubmit = () => {
  if (!validate()) return

  appointmentStore.addAppointment({ ...form })
  ElMessage.success('预约提交成功！我们会尽快与您联系。')

  form.petName = ''
  form.petType = ''
  form.serviceType = ''
  form.date = ''
  form.phone = ''
  form.remark = ''
}
</script>

<template>
  <div class="appointment-form-wrapper">
    <div class="form-heading">
      <span>Booking</span>
      <h3>预约宠物服务</h3>
      <p>填写基础信息后即可生成预约记录。</p>
    </div>

    <el-form :model="form" label-position="top" class="appointment-form">
      <div class="form-grid">
        <el-form-item label="宠物昵称" :error="errors.petName">
          <el-input v-model="form.petName" placeholder="例如：豆包" />
        </el-form-item>
        <el-form-item label="宠物类型" :error="errors.petType">
          <el-select v-model="form.petType" placeholder="请选择" style="width: 100%">
            <el-option v-for="opt in petTypeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item label="服务类型" :error="errors.serviceType">
          <el-select v-model="form.serviceType" placeholder="请选择" style="width: 100%">
            <el-option v-for="opt in serviceTypeOptions" :key="opt" :label="opt" :value="opt" />
          </el-select>
        </el-form-item>
        <el-form-item label="预约日期" :error="errors.date">
          <el-date-picker
            v-model="form.date"
            type="date"
            placeholder="请选择日期"
            style="width: 100%"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="联系电话" :error="errors.phone">
          <el-input v-model="form.phone" placeholder="请输入11位手机号" maxlength="11" />
        </el-form-item>
      </div>

      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" :rows="4" placeholder="特殊情况、性格说明或护理偏好" />
      </el-form-item>

      <button class="submit-btn" type="button" @click="handleSubmit">提交预约</button>
    </el-form>
  </div>
</template>

<script lang="ts">
export default { name: 'AppointmentForm' }
</script>

<style scoped>
.appointment-form-wrapper {
  width: 100%;
  padding: 28px;
  background: white;
  border: 1px solid hsl(var(--border));
  border-radius: 16px;
  box-shadow: 0 12px 30px rgb(27 54 96 / 0.08);
}

.form-heading {
  margin-bottom: 24px;
}

.form-heading span {
  color: hsl(var(--primary));
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.form-heading h3 {
  margin-top: 4px;
  font-size: 26px;
  font-weight: 950;
}

.form-heading p {
  margin-top: 6px;
  color: hsl(var(--muted-foreground));
  font-size: 14px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 16px;
}

.submit-btn {
  width: 100%;
  height: 48px;
  margin-top: 4px;
  border: 0;
  border-radius: 12px;
  background: hsl(var(--primary));
  color: white;
  font-size: 16px;
  font-weight: 950;
  cursor: pointer;
  box-shadow: 0 12px 22px rgb(28 74 191 / 0.22);
}

.submit-btn:hover {
  background: hsl(224 76% 39%);
}

@media (max-width: 640px) {
  .appointment-form-wrapper {
    padding: 22px;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
