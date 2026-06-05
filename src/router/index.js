import { createRouter, createWebHistory } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

import { adminRoutes } from './admin'
import { authRoutes } from './auth'
import { myRoutes } from './my'
import { orderRoutes } from './order'
import { publicRoutes } from './public'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...publicRoutes, ...orderRoutes, ...authRoutes, ...myRoutes, ...adminRoutes],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresRole && auth.user !== null && auth.user.role !== to.meta.requiresRole) {
    return { name: 'home' }
  }
})

export default router