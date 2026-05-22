# Views Directory Grouping

## 목표

`src/views/`의 20개 뷰 파일을 메뉴 그룹별 하위 폴더로 재정리한다.  
라우트·URL·컴포넌트 동작은 변경 없이 파일 위치만 이동한다.

## 최종 디렉토리 구조

```
src/views/
  home/
    HomeView.vue
  village/
    VillageView.vue
  shop/
    ShopView.vue
    ShopDetailView.vue
  farmers/
    FarmersView.vue
    FarmerDetailView.vue
  order/
    CartView.vue
    OrderView.vue
    OrderCompleteView.vue
  auth/
    LoginView.vue
    RegisterView.vue
  my/
    MyOrdersView.vue
    MyOrderDetailView.vue
    MyProfileView.vue
    MyProductsView.vue
  admin/
    AdminView.vue
    AdminFarmersView.vue
    AdminProductsView.vue
    AdminOrdersView.vue
    AdminVillageView.vue
```

## 영향 범위

- **파일 이동**: 20개 뷰 파일을 위 구조로 이동
- **경로 수정**: `src/router/index.ts`의 lazy import 경로만 업데이트
- **변경 없음**: URL, route name, meta, 컴포넌트 내부 코드, AppNav, AppFooter

## 이동 매핑

| 현재 경로 | 이동 후 경로 |
|-----------|-------------|
| `views/HomeView.vue` | `views/home/HomeView.vue` |
| `views/VillageView.vue` | `views/village/VillageView.vue` |
| `views/ShopView.vue` | `views/shop/ShopView.vue` |
| `views/ShopDetailView.vue` | `views/shop/ShopDetailView.vue` |
| `views/FarmersView.vue` | `views/farmers/FarmersView.vue` |
| `views/FarmerDetailView.vue` | `views/farmers/FarmerDetailView.vue` |
| `views/CartView.vue` | `views/order/CartView.vue` |
| `views/OrderView.vue` | `views/order/OrderView.vue` |
| `views/OrderCompleteView.vue` | `views/order/OrderCompleteView.vue` |
| `views/LoginView.vue` | `views/auth/LoginView.vue` |
| `views/RegisterView.vue` | `views/auth/RegisterView.vue` |
| `views/MyOrdersView.vue` | `views/my/MyOrdersView.vue` |
| `views/MyOrderDetailView.vue` | `views/my/MyOrderDetailView.vue` |
| `views/MyProfileView.vue` | `views/my/MyProfileView.vue` |
| `views/MyProductsView.vue` | `views/my/MyProductsView.vue` |
| `views/AdminView.vue` | `views/admin/AdminView.vue` |
| `views/AdminFarmersView.vue` | `views/admin/AdminFarmersView.vue` |
| `views/AdminProductsView.vue` | `views/admin/AdminProductsView.vue` |
| `views/AdminOrdersView.vue` | `views/admin/AdminOrdersView.vue` |
| `views/AdminVillageView.vue` | `views/admin/AdminVillageView.vue` |
