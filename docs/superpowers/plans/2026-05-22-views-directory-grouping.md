# Views Directory Grouping Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/views/`의 20개 뷰 파일을 메뉴 그룹별 하위 폴더로 재정리한다.

**Architecture:** 파일을 그룹별 폴더로 이동하고 `router/index.ts`의 lazy import 경로를 업데이트한다. URL, route name, meta, 컴포넌트 내부 코드는 변경하지 않는다.

**Tech Stack:** Vue 3, Vue Router, TypeScript, Vite, pnpm

---

## File Structure

**이동 대상 (20개 파일):**

| 현재 | 이동 후 |
|------|---------|
| `src/views/HomeView.vue` | `src/views/home/HomeView.vue` |
| `src/views/VillageView.vue` | `src/views/village/VillageView.vue` |
| `src/views/ShopView.vue` | `src/views/shop/ShopView.vue` |
| `src/views/ShopDetailView.vue` | `src/views/shop/ShopDetailView.vue` |
| `src/views/FarmersView.vue` | `src/views/farmers/FarmersView.vue` |
| `src/views/FarmerDetailView.vue` | `src/views/farmers/FarmerDetailView.vue` |
| `src/views/CartView.vue` | `src/views/order/CartView.vue` |
| `src/views/OrderView.vue` | `src/views/order/OrderView.vue` |
| `src/views/OrderCompleteView.vue` | `src/views/order/OrderCompleteView.vue` |
| `src/views/LoginView.vue` | `src/views/auth/LoginView.vue` |
| `src/views/RegisterView.vue` | `src/views/auth/RegisterView.vue` |
| `src/views/MyOrdersView.vue` | `src/views/my/MyOrdersView.vue` |
| `src/views/MyOrderDetailView.vue` | `src/views/my/MyOrderDetailView.vue` |
| `src/views/MyProfileView.vue` | `src/views/my/MyProfileView.vue` |
| `src/views/MyProductsView.vue` | `src/views/my/MyProductsView.vue` |
| `src/views/AdminView.vue` | `src/views/admin/AdminView.vue` |
| `src/views/AdminFarmersView.vue` | `src/views/admin/AdminFarmersView.vue` |
| `src/views/AdminProductsView.vue` | `src/views/admin/AdminProductsView.vue` |
| `src/views/AdminOrdersView.vue` | `src/views/admin/AdminOrdersView.vue` |
| `src/views/AdminVillageView.vue` | `src/views/admin/AdminVillageView.vue` |

**수정 파일:**
- `src/router/index.ts` — import 경로 20개 업데이트

---

### Task 1: 폴더 생성 및 파일 이동

**Files:**
- Move: `src/views/*.vue` → 각 그룹 폴더

- [ ] **Step 1: 모든 그룹 폴더 생성**

```bash
mkdir -p src/views/home src/views/village src/views/shop src/views/farmers src/views/order src/views/auth src/views/my src/views/admin
```

- [ ] **Step 2: home / village 이동**

```bash
mv src/views/HomeView.vue src/views/home/
mv src/views/VillageView.vue src/views/village/
```

- [ ] **Step 3: shop / farmers 이동**

```bash
mv src/views/ShopView.vue src/views/shop/
mv src/views/ShopDetailView.vue src/views/shop/
mv src/views/FarmersView.vue src/views/farmers/
mv src/views/FarmerDetailView.vue src/views/farmers/
```

- [ ] **Step 4: order / auth 이동**

```bash
mv src/views/CartView.vue src/views/order/
mv src/views/OrderView.vue src/views/order/
mv src/views/OrderCompleteView.vue src/views/order/
mv src/views/LoginView.vue src/views/auth/
mv src/views/RegisterView.vue src/views/auth/
```

- [ ] **Step 5: my 이동**

```bash
mv src/views/MyOrdersView.vue src/views/my/
mv src/views/MyOrderDetailView.vue src/views/my/
mv src/views/MyProfileView.vue src/views/my/
mv src/views/MyProductsView.vue src/views/my/
```

- [ ] **Step 6: admin 이동**

```bash
mv src/views/AdminView.vue src/views/admin/
mv src/views/AdminFarmersView.vue src/views/admin/
mv src/views/AdminProductsView.vue src/views/admin/
mv src/views/AdminOrdersView.vue src/views/admin/
mv src/views/AdminVillageView.vue src/views/admin/
```

- [ ] **Step 7: 이동 결과 확인**

```bash
ls src/views/home/ src/views/village/ src/views/shop/ src/views/farmers/ src/views/order/ src/views/auth/ src/views/my/ src/views/admin/
```

Expected: 각 폴더에 해당 뷰 파일들이 있고 `src/views/` 루트에 `.vue` 파일이 없어야 함

---

### Task 2: router/index.ts import 경로 업데이트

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
      component: () => import("@/views/home/HomeView.vue"),
      meta: { layout: "default" },
    },
    {
      path: "/village",
      name: "village",
      component: () => import("@/views/village/VillageView.vue"),
      meta: { layout: "default" },
    },
    {
      path: "/shop",
      name: "shop",
      component: () => import("@/views/shop/ShopView.vue"),
      meta: { layout: "default" },
    },
    {
      path: "/shop/:id",
      name: "shop-detail",
      component: () => import("@/views/shop/ShopDetailView.vue"),
      meta: { layout: "default" },
    },
    {
      path: "/farmers",
      name: "farmers",
      component: () => import("@/views/farmers/FarmersView.vue"),
      meta: { layout: "default" },
    },
    {
      path: "/farmers/:id",
      name: "farmer-detail",
      component: () => import("@/views/farmers/FarmerDetailView.vue"),
      meta: { layout: "default" },
    },
    // Order
    {
      path: "/cart",
      name: "cart",
      component: () => import("@/views/order/CartView.vue"),
      meta: { layout: "default", requiresAuth: true },
    },
    {
      path: "/order",
      name: "order",
      component: () => import("@/views/order/OrderView.vue"),
      meta: { layout: "default", requiresAuth: true },
    },
    {
      path: "/order/complete",
      name: "order-complete",
      component: () => import("@/views/order/OrderCompleteView.vue"),
      meta: { layout: "default", requiresAuth: true },
    },
    // Auth
    {
      path: "/auth/login",
      name: "login",
      component: () => import("@/views/auth/LoginView.vue"),
      meta: { layout: "default" },
    },
    {
      path: "/auth/register",
      name: "register",
      component: () => import("@/views/auth/RegisterView.vue"),
      meta: { layout: "default" },
    },
    // My Page
    {
      path: "/my/orders",
      name: "my-orders",
      component: () => import("@/views/my/MyOrdersView.vue"),
      meta: { layout: "default", requiresAuth: true },
    },
    {
      path: "/my/orders/:id",
      name: "my-order-detail",
      component: () => import("@/views/my/MyOrderDetailView.vue"),
      meta: { layout: "default", requiresAuth: true },
    },
    {
      path: "/my/profile",
      name: "my-profile",
      component: () => import("@/views/my/MyProfileView.vue"),
      meta: { layout: "default", requiresAuth: true },
    },
    {
      path: "/my/products",
      name: "my-products",
      component: () => import("@/views/my/MyProductsView.vue"),
      meta: { layout: "default", requiresAuth: true, requiresRole: "farmer" },
    },
    // Admin
    {
      path: "/admin",
      name: "admin",
      component: () => import("@/views/admin/AdminView.vue"),
      meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
    },
    {
      path: "/admin/farmers",
      name: "admin-farmers",
      component: () => import("@/views/admin/AdminFarmersView.vue"),
      meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
    },
    {
      path: "/admin/products",
      name: "admin-products",
      component: () => import("@/views/admin/AdminProductsView.vue"),
      meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
    },
    {
      path: "/admin/orders",
      name: "admin-orders",
      component: () => import("@/views/admin/AdminOrdersView.vue"),
      meta: { layout: "admin", requiresAuth: true, requiresRole: "admin" },
    },
    {
      path: "/admin/village",
      name: "admin-village",
      component: () => import("@/views/admin/AdminVillageView.vue"),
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

---

### Task 3: 타입 체크 및 빌드 검증

**Files:** (수정 없음, 검증만)

- [ ] **Step 1: 타입 체크**

```bash
pnpm vue-tsc --noEmit
```

Expected: 출력 없이 종료 (에러 없음)

- [ ] **Step 2: 빌드 확인**

```bash
pnpm build
```

Expected: `dist/` 생성, 에러 없음
