const meta = (extra = {}) => ({ layout: 'default', requiresAuth: true, ...extra })

export const myRoutes = [
  {
    path: '/my/orders',
    name: 'my-orders',
    component: () => import('@/views/my/orders/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/my/orders/:id',
    name: 'my-order-detail',
    component: () => import('@/views/my/orders/DetailPage.vue'),
    meta: meta(),
  },
  {
    path: '/my/profile',
    name: 'my-profile',
    component: () => import('@/views/my/profile/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/my/products',
    name: 'my-products',
    component: () => import('@/views/my/products/IndexPage.vue'),
    meta: meta({ requiresRole: 'FARMER' }),
  },
]
