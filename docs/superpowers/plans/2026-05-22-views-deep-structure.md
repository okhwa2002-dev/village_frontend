# Views Deep Directory Structure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/views/` 하위 구조를 더 깊게 재정리하고 파일명을 IndexPage/DetailPage/Page 접미사로 통일한다.

**Architecture:** 그룹별로 하위 폴더를 만들어 파일을 이동·이름 변경하고, `router/index.ts`의 import 경로를 새 경로로 교체한다. URL, route name, meta, 파일 내부 코드는 변경하지 않는다.

**Tech Stack:** Vue 3, Vue Router, TypeScript, Vite, pnpm (Bash 명령어 사용)

---

### Task 1: home · village · shop · farmers · auth 이름 변경

**Files:**
- Move/Rename: 8개 파일 (같은 폴더 내 이름만 변경)

- [ ] **Step 1: home · village 이름 변경**

```bash
mv src/views/home/HomeView.vue src/views/home/IndexPage.vue
mv src/views/village/VillageView.vue src/views/village/IndexPage.vue
```

- [ ] **Step 2: shop 이름 변경**

```bash
mv src/views/shop/ShopView.vue src/views/shop/IndexPage.vue
mv src/views/shop/ShopDetailView.vue src/views/shop/DetailPage.vue
```

- [ ] **Step 3: farmers 이름 변경**

```bash
mv src/views/farmers/FarmersView.vue src/views/farmers/IndexPage.vue
mv src/views/farmers/FarmerDetailView.vue src/views/farmers/DetailPage.vue
```

- [ ] **Step 4: auth 이름 변경 (View → Page)**

```bash
mv src/views/auth/LoginView.vue src/views/auth/LoginPage.vue
mv src/views/auth/RegisterView.vue src/views/auth/RegisterPage.vue
```

- [ ] **Step 5: 결과 확인**

```bash
ls src/views/home/ src/views/village/ src/views/shop/ src/views/farmers/ src/views/auth/
```

Expected:
```
src/views/home/:    IndexPage.vue
src/views/village/: IndexPage.vue
src/views/shop/:    IndexPage.vue  DetailPage.vue
src/views/farmers/: IndexPage.vue  DetailPage.vue
src/views/auth/:    LoginPage.vue  RegisterPage.vue
```

---

### Task 2: order 하위 구조 생성 및 이동

**Files:**
- Create dirs: `src/views/order/cart/`, `src/views/order/complete/`
- Move/Rename: 3개 파일

- [ ] **Step 1: 하위 폴더 생성**

```bash
mkdir -p src/views/order/cart src/views/order/complete
```

- [ ] **Step 2: 파일 이동·이름 변경**

```bash
mv src/views/order/OrderView.vue src/views/order/IndexPage.vue
mv src/views/order/CartView.vue src/views/order/cart/IndexPage.vue
mv src/views/order/OrderCompleteView.vue src/views/order/complete/IndexPage.vue
```

- [ ] **Step 3: 결과 확인**

```bash
ls src/views/order/ src/views/order/cart/ src/views/order/complete/
```

Expected:
```
src/views/order/:          IndexPage.vue  cart/  complete/
src/views/order/cart/:     IndexPage.vue
src/views/order/complete/: IndexPage.vue
```

---

### Task 3: my 하위 구조 생성 및 이동

**Files:**
- Create dirs: `src/views/my/orders/`, `src/views/my/profile/`, `src/views/my/products/`
- Move/Rename: 4개 파일

- [ ] **Step 1: 하위 폴더 생성**

```bash
mkdir -p src/views/my/orders src/views/my/profile src/views/my/products
```

- [ ] **Step 2: 파일 이동·이름 변경**

```bash
mv src/views/my/MyOrdersView.vue src/views/my/orders/IndexPage.vue
mv src/views/my/MyOrderDetailView.vue src/views/my/orders/DetailPage.vue
mv src/views/my/MyProfileView.vue src/views/my/profile/IndexPage.vue
mv src/views/my/MyProductsView.vue src/views/my/products/IndexPage.vue
```

- [ ] **Step 3: 결과 확인**

```bash
ls src/views/my/orders/ src/views/my/profile/ src/views/my/products/
```

Expected:
```
src/views/my/orders/:   IndexPage.vue  DetailPage.vue
src/views/my/profile/:  IndexPage.vue
src/views/my/products/: IndexPage.vue
```

---

### Task 4: admin 하위 구조 생성 및 이동

**Files:**
- Create dirs: `src/views/admin/farmers/`, `src/views/admin/products/`, `src/views/admin/orders/`, `src/views/admin/village/`
- Move/Rename: 5개 파일

- [ ] **Step 1: 하위 폴더 생성**

```bash
mkdir -p src/views/admin/farmers src/views/admin/products src/views/admin/orders src/views/admin/village
```

- [ ] **Step 2: 파일 이동·이름 변경**

```bash
mv src/views/admin/AdminView.vue src/views/admin/IndexPage.vue
mv src/views/admin/AdminFarmersView.vue src/views/admin/farmers/IndexPage.vue
mv src/views/admin/AdminProductsView.vue src/views/admin/products/IndexPage.vue
mv src/views/admin/AdminOrdersView.vue src/views/admin/orders/IndexPage.vue
mv src/views/admin/AdminVillageView.vue src/views/admin/village/IndexPage.vue
```

- [ ] **Step 3: 결과 확인**

```bash
ls src/views/admin/ src/views/admin/farmers/ src/views/admin/products/ src/views/admin/orders/ src/views/admin/village/
```

Expected:
```
src/views/admin/:          IndexPage.vue  farmers/  products/  orders/  village/
src/views/admin/farmers/:  IndexPage.vue
src/views/admin/products/: IndexPage.vue
src/views/admin/orders/:   IndexPage.vue
src/views/admin/village/:  IndexPage.vue
```

---

### Task 5: router/index.ts import 경로 전체 업데이트

**Files:**
- Modify: `src/router/index.ts`

- [ ] **Step 1: router/index.ts 전체 교체**

`src/router/index.ts`를 아래 내용으로 교체한다:

```ts
import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Public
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
    // Order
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
    // Auth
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
    // My Page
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
    // Admin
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
  ],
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

- [ ] **Step 2: 결과 확인**

```bash
grep "@/views/" src/router/index.ts
```

Expected: 20개 import 경로 모두 새 구조 사용, 구 경로(`HomeView`, `ShopView` 등) 없음

---

### Task 6: 타입 체크 및 빌드 검증

- [ ] **Step 1: 타입 체크**

```bash
pnpm vue-tsc --noEmit
```

Expected: 출력 없이 종료 (에러 없음)

- [ ] **Step 2: 빌드 확인**

```bash
pnpm build
```

Expected: `dist/` 생성, 에러 없음, `✓ built in` 메시지 출력