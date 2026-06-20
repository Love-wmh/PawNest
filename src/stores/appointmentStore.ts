import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 预约记录类型
export interface Appointment {
  id: number
  petName: string
  petType: string
  serviceType: string
  date: string
  phone: string
  remark: string
  createTime: string
}

// 预约 Store
export const useAppointmentStore = defineStore('appointment', () => {
  // 状态
  const appointments = ref<Appointment[]>([])
  let nextId = 1

  // 计算属性
  const appointmentCount = computed(() => appointments.value.length)

  const latestAppointment = computed(() => {
    if (appointments.value.length === 0) return null
    return appointments.value[appointments.value.length - 1]
  })

  // 操作
  const addAppointment = (data: Omit<Appointment, 'id' | 'createTime'>) => {
    const appointment: Appointment = {
      ...data,
      id: nextId++,
      createTime: new Date().toLocaleString('zh-CN')
    }
    appointments.value.push(appointment)
    return appointment
  }

  const removeAppointment = (id: number) => {
    const index = appointments.value.findIndex(a => a.id === id)
    if (index > -1) {
      appointments.value.splice(index, 1)
    }
  }

  const clearAppointments = () => {
    appointments.value = []
  }

  return {
    appointments,
    appointmentCount,
    latestAppointment,
    addAppointment,
    removeAppointment,
    clearAppointments
  }
})
