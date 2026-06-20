import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 宠物用品/服务类型
export interface PetItem {
  id: number
  name: string
  category: string
  type: string
  price: number
  tags: string[]
  image: string
  description: string
}

// 宠物数据 Store
export const usePetStore = defineStore('pet', () => {
  // 状态
  const items = ref<PetItem[]>([
    {
      id: 1,
      name: '幼猫营养粮',
      category: 'food',
      type: '用品',
      price: 89,
      tags: ['营养', '幼猫', '热销'],
      image: 'https://images.unsplash.com/photo-1589924691994-401358655e45?w=400&h=300&fit=crop',
      description: '适合幼猫成长阶段的高蛋白营养粮，含有关节保护成分，帮助幼猫健康成长。'
    },
    {
      id: 2,
      name: '宠物精致洗护',
      category: 'service',
      type: '服务',
      price: 68,
      tags: ['洗护', '预约', '推荐'],
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&h=300&fit=crop',
      description: '提供基础清洁、毛发护理和耳部清洁服务，使用天然温和配方。'
    },
    {
      id: 3,
      name: '猫咪玩具套装',
      category: 'toy',
      type: '用品',
      price: 45,
      tags: ['玩具', '互动', '热销'],
      image: 'https://images.unsplash.com/photo-1545244848-7cb0b88b107e?w=400&h=300&fit=crop',
      description: '包含逗猫棒、小球、老鼠玩具等多种玩具，满足猫咪日常玩耍需求。'
    },
    {
      id: 4,
      name: '宠物美容造型',
      category: 'service',
      type: '服务',
      price: 128,
      tags: ['美容', '预约', '推荐'],
      image: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=400&h=300&fit=crop',
      description: '专业宠物美容师提供修剪造型、指甲修剪、耳部清洁等服务。'
    },
    {
      id: 5,
      name: '舒适宠物窝',
      category: 'nest',
      type: '用品',
      price: 158,
      tags: ['窝垫', '舒适', '推荐'],
      image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop',
      description: '柔软舒适的宠物窝，采用亲肤面料，可拆洗设计，适合中小型宠物。'
    },
    {
      id: 6,
      name: '宠物寄养服务',
      category: 'service',
      type: '服务',
      price: 80,
      tags: ['寄养', '预约'],
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop',
      description: '提供专业宠物寄养服务，24小时照料，定期发送宠物状态报告。'
    },
    {
      id: 7,
      name: '宠物牵引绳',
      category: 'accessory',
      type: '用品',
      price: 59,
      tags: ['牵引', '外出'],
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
      description: '可调节长度牵引绳，反光设计保障夜间安全，舒适手柄不勒手。'
    },
    {
      id: 8,
      name: '健康咨询服务',
      category: 'service',
      type: '服务',
      price: 50,
      tags: ['健康', '咨询', '推荐'],
      image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&h=300&fit=crop',
      description: '专业兽医在线解答宠物健康问题，提供日常护理建议和疾病预防指导。'
    }
  ])

  const favoriteIds = ref<number[]>([])

  // 计算属性
  const favoriteCount = computed(() => favoriteIds.value.length)

  const favoriteItems = computed(() => 
    items.value.filter(item => favoriteIds.value.includes(item.id))
  )

  const hotItems = computed(() => 
    items.value.filter(item => item.tags.includes('热销') || item.tags.includes('推荐'))
  )

  const services = computed(() => 
    items.value.filter(item => item.type === '服务')
  )

  const products = computed(() => 
    items.value.filter(item => item.type === '用品')
  )

  const isFavorite = (id: number) => favoriteIds.value.includes(id)

  // 操作
  const toggleFavorite = (id: number) => {
    const index = favoriteIds.value.indexOf(id)
    if (index > -1) {
      favoriteIds.value.splice(index, 1)
    } else {
      favoriteIds.value.push(id)
    }
  }

  const getItemById = (id: number): PetItem | undefined => {
    return items.value.find(item => item.id === id)
  }

  const getItemsByCategory = (category: string) => {
    return items.value.filter(item => item.category === category)
  }

  return {
    items,
    favoriteIds,
    favoriteCount,
    favoriteItems,
    hotItems,
    services,
    products,
    isFavorite,
    toggleFavorite,
    getItemById,
    getItemsByCategory
  }
})
