import type { RouteRecordRaw } from "vue-router";

export const authRoutes: RouteRecordRaw[] = [
  {
    path: "/auth/login",
    name: "login",
    component: () => import("@/views/auth/LoginPage.vue"),
    meta: { layout: "default" },
  },
  {
    path: "/auth/register",
    name: "register",
    component: () => import("@/views/auth/RegisterPage.vue"),
    meta: { layout: "default" },
  },
];