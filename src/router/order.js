const meta = (extra = {}) => ({ layout: 'default', requiresAuth: true, ...extra })

export const orderRoutes = [
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/order/cart/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/order',
    name: 'order',
    component: () => import('@/views/order/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/order/complete',
    name: 'order-complete',
    component: () => import('@/views/order/complete/IndexPage.vue'),
    meta: meta(),
  },
]
