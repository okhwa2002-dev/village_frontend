# Router File Split Design

## 목표

`src/router/index.ts` 하나에 몰려 있는 20개 라우트를 대분류별 파일로 분리한다.
URL, route name, meta, beforeEach 로직은 변경하지 않는다.

## 파일 구조

```
src/router/
  index.ts          ← createRouter + beforeEach만 남김 (routes 배열 조합)
  publicRoutes.ts   ← home, village, shop, shop-detail, farmers, farmer-detail (6개)
  orderRoutes.ts    ← cart, order, order-complete (3개)
  authRoutes.ts     ← login, register (2개)
  myRoutes.ts       ← my-orders, my-order-detail, my-profile, my-products (4개)
  adminRoutes.ts    ← admin, admin-farmers, admin-products, admin-orders, admin-village (5개)
```

## 각 라우트 파일 인터페이스

각 파일은 `RouteRecordRaw[]` 배열을 named export로 내보낸다.

```ts
import type { RouteRecordRaw } from "vue-router";
export const xxxxxRoutes: RouteRecordRaw[] = [ ... ];
```

export 이름: `publicRoutes`, `orderRoutes`, `authRoutes`, `myRoutes`, `adminRoutes`

## index.ts 구조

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

## 라우트 그룹별 포함 라우트

| 파일 | 포함 라우트 (name) |
|------|--------------------|
| `publicRoutes.ts` | home, village, shop, shop-detail, farmers, farmer-detail |
| `orderRoutes.ts` | cart, order, order-complete |
| `authRoutes.ts` | login, register |
| `myRoutes.ts` | my-orders, my-order-detail, my-profile, my-products |
| `adminRoutes.ts` | admin, admin-farmers, admin-products, admin-orders, admin-village |

## 영향 범위

- **생성**: `publicRoutes.ts`, `orderRoutes.ts`, `authRoutes.ts`, `myRoutes.ts`, `adminRoutes.ts`
- **수정**: `src/router/index.ts` (routes 배열 → import 조합으로 교체)
- **변경 없음**: URL path, route name, meta, beforeEach 로직, 뷰 파일, 스토어