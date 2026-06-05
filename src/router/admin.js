const meta = (extra = {}) => ({ layout: 'default', requiresAuth: true, requiresRole: 'ADMIN', ...extra })

export const adminRoutes = [
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/admin/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/admin/farmers',
    name: 'admin-farmers',
    component: () => import('@/views/admin/farmers/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/admin/products',
    name: 'admin-products',
    component: () => import('@/views/admin/products/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/admin/orders',
    name: 'admin-orders',
    component: () => import('@/views/admin/orders/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/admin/village',
    name: 'admin-village',
    component: () => import('@/views/admin/village/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/admin/settings/codes',
    name: 'admin-settings-codes',
    component: () => import('@/views/admin/settings/codes/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/admin/settings/menus',
    name: 'admin-settings-menus',
    component: () => import('@/views/admin/settings/menus/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/admin/settings/organizations',
    name: 'admin-settings-organizations',
    component: () => import('@/views/admin/settings/organizations/IndexPage.vue'),
    meta: meta(),
  },
  {
    path: '/admin/settings/permissions',
    name: 'admin-settings-permissions',
    component: () => import('@/views/admin/settings/permissions/IndexPage.vue'),
    meta: meta(),
  },
]
