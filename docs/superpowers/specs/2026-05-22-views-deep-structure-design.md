# Views Deep Directory Structure & File Rename Design

## 목표

현재 그룹별 1단계 폴더 구조를 더 깊은 하위 구조로 재정리하고,
파일명을 `IndexPage.vue` / `DetailPage.vue` / `Page` 접미사로 통일한다.

## 최종 디렉토리 구조

```
src/views/
  home/
    IndexPage.vue               (← HomeView.vue)
  village/
    IndexPage.vue               (← VillageView.vue)
  shop/
    IndexPage.vue               (← ShopView.vue)
    DetailPage.vue              (← ShopDetailView.vue)
  farmers/
    IndexPage.vue               (← FarmersView.vue)
    DetailPage.vue              (← FarmerDetailView.vue)
  order/
    IndexPage.vue               (← OrderView.vue)
    cart/
      IndexPage.vue             (← CartView.vue)
    complete/
      IndexPage.vue             (← OrderCompleteView.vue)
  auth/
    LoginPage.vue               (← LoginView.vue)
    RegisterPage.vue            (← RegisterView.vue)
  my/
    orders/
      IndexPage.vue             (← MyOrdersView.vue)
      DetailPage.vue            (← MyOrderDetailView.vue)
    profile/
      IndexPage.vue             (← MyProfileView.vue)
    products/
      IndexPage.vue             (← MyProductsView.vue)
  admin/
    IndexPage.vue               (← AdminView.vue)
    farmers/
      IndexPage.vue             (← AdminFarmersView.vue)
    products/
      IndexPage.vue             (← AdminProductsView.vue)
    orders/
      IndexPage.vue             (← AdminOrdersView.vue)
    village/
      IndexPage.vue             (← AdminVillageView.vue)
```

## 이동 매핑 (20개 전체)

| 현재 경로 | 이동 후 경로 |
|-----------|-------------|
| `views/home/HomeView.vue` | `views/home/IndexPage.vue` |
| `views/village/VillageView.vue` | `views/village/IndexPage.vue` |
| `views/shop/ShopView.vue` | `views/shop/IndexPage.vue` |
| `views/shop/ShopDetailView.vue` | `views/shop/DetailPage.vue` |
| `views/farmers/FarmersView.vue` | `views/farmers/IndexPage.vue` |
| `views/farmers/FarmerDetailView.vue` | `views/farmers/DetailPage.vue` |
| `views/order/OrderView.vue` | `views/order/IndexPage.vue` |
| `views/order/CartView.vue` | `views/order/cart/IndexPage.vue` |
| `views/order/OrderCompleteView.vue` | `views/order/complete/IndexPage.vue` |
| `views/auth/LoginView.vue` | `views/auth/LoginPage.vue` |
| `views/auth/RegisterView.vue` | `views/auth/RegisterPage.vue` |
| `views/my/MyOrdersView.vue` | `views/my/orders/IndexPage.vue` |
| `views/my/MyOrderDetailView.vue` | `views/my/orders/DetailPage.vue` |
| `views/my/MyProfileView.vue` | `views/my/profile/IndexPage.vue` |
| `views/my/MyProductsView.vue` | `views/my/products/IndexPage.vue` |
| `views/admin/AdminView.vue` | `views/admin/IndexPage.vue` |
| `views/admin/AdminFarmersView.vue` | `views/admin/farmers/IndexPage.vue` |
| `views/admin/AdminProductsView.vue` | `views/admin/products/IndexPage.vue` |
| `views/admin/AdminOrdersView.vue` | `views/admin/orders/IndexPage.vue` |
| `views/admin/AdminVillageView.vue` | `views/admin/village/IndexPage.vue` |

## 영향 범위

- **파일 이동·이름 변경**: 20개 전체
- **경로 수정**: `src/router/index.ts` import 경로 20개 업데이트
- **변경 없음**: URL, route name, meta, 파일 내부 코드