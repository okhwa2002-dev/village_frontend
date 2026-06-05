const meta = (extra = {}) => ({ layout: 'default', ...extra })

export const publicRoutes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/home/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/village',
    name: 'village',
    component: () => import('@/views/village/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/village/:section',
    name: 'village-section',
    component: () => import('@/views/village/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/shop',
    name: 'shop',
    component: () => import('@/views/shop/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/shop/:id',
    name: 'shop-detail',
    component: () => import('@/views/shop/DetailPage.vue'),
    meta: meta(),
  },
  {
    path: '/farmers',
    name: 'farmers',
    component: () => import('@/views/farmers/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/farmers/:id',
    name: 'farmer-detail',
    component: () => import('@/views/farmers/DetailPage.vue'),
    meta: meta(),
  },
]
