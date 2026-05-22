# Village Frontend — CLAUDE.md

## 프로젝트 개요
시골 마을 농산물 마켓 프론트엔드.
Vue 3 + TypeScript + Vite + Pinia + Vue Router + UnoCSS

## 기술 스택

| 항목 | 버전 |
|------|------|
| Vue | ^3.5 |
| TypeScript | ~6.0 |
| Vite | ^8.0 |
| Pinia | ^3.0 |
| Vue Router | ^5.0 |
| UnoCSS | ^66.6.8 |

## 아키텍처

요청 흐름:
```
사용자 액션
  → src/views/*.vue          (페이지 단위 뷰)
  → src/stores/*.ts          (Pinia 상태 관리)
  → src/api/*.ts             (백엔드 API 호출)
  → Backend API (localhost:3000/api)
```

레이아웃 분기:
```
App.vue
  → route.meta.layout === 'admin'  → AdminLayout.vue
  → 그 외                          → DefaultLayout.vue
```

## 디렉토리 구조

```
src/
  api/           # 백엔드 API 호출 함수 (도메인별)
  assets/        # 전역 CSS
  components/    # 공용 컴포넌트 (AppNav, AppFooter 등)
  layouts/       # DefaultLayout, AdminLayout
  router/        # Vue Router 설정
  stores/        # Pinia 스토어 (auth, cart)
  views/         # 페이지 뷰 (라우트 1:1 매핑)
```

## 파일 생성 규칙

- 파일명은 PascalCase (Vue 컴포넌트/뷰), camelCase (TS 모듈)
- 뷰: `ShopView.vue`, `AdminFarmersView.vue`
- 컴포넌트: `AppNav.vue`, `ProductCard.vue`
- 스토어: `auth.ts`, `cart.ts`
- API: `authApi.ts`, `productApi.ts`

## 라우트 구조

| 경로 | 뷰 | 레이아웃 | 인증 |
|------|----|----------|------|
| `/` | HomeView | default | - |
| `/village` | VillageView | default | - |
| `/shop` | ShopView | default | - |
| `/shop/:id` | ShopDetailView | default | - |
| `/farmers` | FarmersView | default | - |
| `/farmers/:id` | FarmerDetailView | default | - |
| `/cart` | CartView | default | 필요 |
| `/order` | OrderView | default | 필요 |
| `/order/complete` | OrderCompleteView | default | 필요 |
| `/auth/login` | LoginView | default | - |
| `/auth/register` | RegisterView | default | - |
| `/my/orders` | MyOrdersView | default | 필요 |
| `/my/orders/:id` | MyOrderDetailView | default | 필요 |
| `/my/profile` | MyProfileView | default | 필요 |
| `/my/products` | MyProductsView | default | 필요 (farmer) |
| `/admin` | AdminView | admin | 필요 (admin) |
| `/admin/farmers` | AdminFarmersView | admin | 필요 (admin) |
| `/admin/products` | AdminProductsView | admin | 필요 (admin) |
| `/admin/orders` | AdminOrdersView | admin | 필요 (admin) |
| `/admin/village` | AdminVillageView | admin | 필요 (admin) |

라우트 meta:
```ts
meta: {
  layout: 'default' | 'admin'
  requiresAuth?: true
  requiresRole?: 'farmer' | 'admin'
}
```

## 주요 규칙

### 스타일 (UnoCSS)
- 인라인 유틸리티 클래스만 사용. 별도 CSS 파일 금지 (전역 `main.css` 제외).
- 색상 테마: green-700 (메인), gray-계열 (보조)
- 반응형: `md:` 브레이크포인트 기준으로 모바일 우선 설계
- 아이콘: `i-lucide-*` 클래스 사용 (presetIcons)
- 폰트: Noto Sans KR (presetWebFonts)

### 상태 관리 (Pinia)
- `stores/auth.ts`: 로그인 유저 정보, accessToken, isLoggedIn
- `stores/cart.ts`: 장바구니 아이템, totalCount, totalPrice
- 스토어에서 직접 API 호출 금지 — API는 `src/api/`에서 분리

### 인증
- JWT Access Token을 `localStorage`에 저장 (`accessToken` 키)
- 라우터 가드에서 `auth.isLoggedIn`으로 접근 제어
- API 호출 시 `Authorization: Bearer <token>` 헤더 첨부

### API 연동
- `src/api/` 디렉토리에 도메인별 파일 작성
- 기본 URL: `http://localhost:3000/api`
- 응답 형식: `{ success: boolean, data: T, message?: string }`
- 401 응답 시 자동으로 로그아웃 처리

### 컴포넌트 작성
- `<script setup lang="ts">` 사용
- Props는 `defineProps<{}>()` 타입 명시
- Emit은 `defineEmits<{}>()` 타입 명시

## 실행 환경
- 명령어는 **Bash** 도구를 사용 (PowerShell 사용 금지).

## 실행

```bash
pnpm dev        # 개발 서버 (http://localhost:5173)
pnpm build      # 프로덕션 빌드 (type-check 포함)
pnpm preview    # 빌드 결과 미리보기
```

## 백엔드 연동
- 백엔드 API: `http://localhost:3000/api`
- API 문서: `http://localhost:3000/docs`
- 개발 시 백엔드와 프론트 동시 실행 필요
