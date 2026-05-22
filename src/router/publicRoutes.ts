import type { RouteRecordRaw } from "vue-router";

export const publicRoutes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/home/IndexPage.vue"),
    meta: { layout: "default" },
  },
  {
    path: "/village",
    name: "village",
    component: () => import("@/views/village/IndexPage.vue"),
    meta: { layout: "default" },
  },
  {
    path: "/shop",
    name: "shop",
    component: () => import("@/views/shop/IndexPage.vue"),
    meta: { layout: "default" },
  },
  {
    path: "/shop/:id",
    name: "shop-detail",
    component: () => import("@/views/shop/DetailPage.vue"),
    meta: { layout: "default" },
  },
  {
    path: "/farmers",
    name: "farmers",
    component: () => import("@/views/farmers/IndexPage.vue"),
    meta: { layout: "default" },
  },
  {
    path: "/farmers/:id",
    name: "farmer-detail",
    component: () => import("@/views/farmers/DetailPage.vue"),
    meta: { layout: "default" },
  },
];
