import type { RouteRecordRaw } from "vue-router";

export const adminRoutes: RouteRecordRaw[] = [
  {
    path: "/admin",
    name: "admin",
    component: () => import("@/views/admin/IndexPage.vue"),
    meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
  },
  {
    path: "/admin/farmers",
    name: "admin-farmers",
    component: () => import("@/views/admin/farmers/IndexPage.vue"),
    meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
  },
  {
    path: "/admin/products",
    name: "admin-products",
    component: () => import("@/views/admin/products/IndexPage.vue"),
    meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
  },
  {
    path: "/admin/orders",
    name: "admin-orders",
    component: () => import("@/views/admin/orders/IndexPage.vue"),
    meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
  },
  {
    path: "/admin/village",
    name: "admin-village",
    component: () => import("@/views/admin/village/IndexPage.vue"),
    meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
  },
];