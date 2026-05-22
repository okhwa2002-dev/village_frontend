# Router File Split Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/router/index.ts`의 20개 라우트를 5개 대분류 파일로 분리한다.

**Architecture:** 각 대분류별 `RouteRecordRaw[]` 배열을 named export하는 파일을 생성하고, `index.ts`는 이를 import해 spread로 조합한다. URL·route name·meta·beforeEach 로직은 변경하지 않는다.

**Tech Stack:** Vue Router 5, TypeScript, Vite, pnpm

---

### Task 1: 라우트 파일 5개 생성

**Files:**
- Create: `src/router/publicRoutes.ts`
- Create: `src/router/orderRoutes.ts`
- Create: `src/router/authRoutes.ts`
- Create: `src/router/myRoutes.ts`
- Create: `src/router/adminRoutes.ts`

- [ ] **Step 1: publicRoutes.ts 생성**

`src/router/publicRoutes.ts`:

```ts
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
```

- [ ] **Step 2: orderRoutes.ts 생성**

`src/router/orderRoutes.ts`:

```ts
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
```

- [ ] **Step 3: authRoutes.ts 생성**

`src/router/authRoutes.ts`:

```ts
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
```

- [ ] **Step 4: myRoutes.ts 생성**

`src/router/myRoutes.ts`:

```ts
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
```

- [ ] **Step 5: adminRoutes.ts 생성**

`src/router/adminRoutes.ts`:

```ts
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
```

- [ ] **Step 6: 생성 확인**

```bash
ls src/router/
```

Expected: `index.ts  publicRoutes.ts  orderRoutes.ts  authRoutes.ts  myRoutes.ts  adminRoutes.ts`

---

### Task 2: index.ts 업데이트

**Files:**
- Modify: `src/router/index.ts`

- [ ] **Step 1: index.ts 전체 교체**

`src/router/index.ts`:

```ts
import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { publicRoutes } from "./publicRoutes";
import { orderRoutes } from "./orderRoutes";
import { authRoutes } from "./authRoutes";
import { myRoutes } from "./myRoutes";
import { adminRoutes } from "./adminRoutes";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...publicRoutes, ...orderRoutes, ...authRoutes, ...myRoutes, ...adminRoutes],
});

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: "login", query: { redirect: to.fullPath } };
  }

  if (to.meta.requiresRole && auth.user?.role !== to.meta.requiresRole) {
    return { name: "home" };
  }
});

export default router;
```

- [ ] **Step 2: 확인**

```bash
grep -n "import" src/router/index.ts
```

Expected: 5개 라우트 파일 import 확인, 인라인 라우트 정의 없음

---

### Task 3: 타입 체크 및 빌드 검증

- [ ] **Step 1: 타입 체크**

```bash
pnpm vue-tsc --noEmit
```

Expected: 출력 없이 종료 (에러 없음)

- [ ] **Step 2: 빌드**

```bash
pnpm build
```

Expected: `✓ built in` 메시지, 에러 없음