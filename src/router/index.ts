import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// 路由配置
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/pet/:id',
    name: 'PetDetail',
    component: () => import('@/views/PetDetailView.vue'),
    meta: { title: '宠物详情' }
  },
  {
    path: '/appointment',
    name: 'Appointment',
    component: () => import('@/views/AppointmentView.vue'),
    meta: { title: '服务预约' }
  },
  {
    path: '/favorite',
    name: 'Favorite',
    component: () => import('@/views/FavoriteView.vue'),
    meta: { title: '我的收藏' }
  },
  {
    path: '/guide',
    name: 'Guide',
    component: () => import('@/views/GuideView.vue'),
    meta: { title: '养宠指南' },
    redirect: '/guide/care',
    children: [
      {
        path: 'care',
        name: 'CareGuide',
        component: () => import('@/views/guide/CareGuideView.vue'),
        meta: { title: '护理指南' }
      },
      {
        path: 'food',
        name: 'FoodGuide',
        component: () => import('@/views/guide/FoodGuideView.vue'),
        meta: { title: '饮食建议' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// 路由守卫 - 设置页面标题
router.beforeEach((to, _from, next) => {
  const title = to.meta.title as string
  document.title = title ? `${title} - 宠爱生活馆` : '宠爱生活馆'
  next()
})

export default router
