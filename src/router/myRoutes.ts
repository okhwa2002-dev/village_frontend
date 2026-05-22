import type { RouteRecordRaw } from "vue-router";

export const myRoutes: RouteRecordRaw[] = [
  {
    path: "/my/orders",
    name: "my-orders",
    component: () => import("@/views/my/orders/IndexPage.vue"),
    meta: { layout: "default", requiresAuth: true },
  },
  {
    path: "/my/orders/:id",
    name: "my-order-detail",
    component: () => import("@/views/my/orders/DetailPage.vue"),
    meta: { layout: "default", requiresAuth: true },
  },
  {
    path: "/my/profile",
    name: "my-profile",
    component: () => import("@/views/my/profile/IndexPage.vue"),
    meta: { layout: "default", requiresAuth: true },
  },
  {
    path: "/my/products",
    name: "my-products",
    component: () => import("@/views/my/products/IndexPage.vue"),
    meta: { layout: "default", requiresAuth: true, requiresRole: "farmer" },
  },
];
