import type { RouteRecordRaw } from "vue-router";

export const orderRoutes: RouteRecordRaw[] = [
  {
    path: "/cart",
    name: "cart",
    component: () => import("@/views/order/cart/IndexPage.vue"),
    meta: { layout: "default", requiresAuth: true },
  },
  {
    path: "/order",
    name: "order",
    component: () => import("@/views/order/IndexPage.vue"),
    meta: { layout: "default", requiresAuth: true },
  },
  {
    path: "/order/complete",
    name: "order-complete",
    component: () => import("@/views/order/complete/IndexPage.vue"),
    meta: { layout: "default", requiresAuth: true },
  },
];