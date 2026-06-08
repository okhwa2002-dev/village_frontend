# 프로젝트 규칙

## 스택
- Vue 3 Options API + Pug 템플릿 + JavaScript (TypeScript 미사용)
- UnoCSS (유틸리티) + SCSS (컴포넌트)
- Pinia (mapStores / mapState / mapActions)
- axios (request/response 인터셉터)

## CSS 역할 분리

| 용도 | 방법 |
|------|------|
| 유틸리티 (간격·정렬) | UnoCSS 클래스 |
| 디자인 토큰 (색상·radius) | CSS 변수 (`src/css/app.scss`) |
| 재사용 컴포넌트 스타일 | `src/css/base-components.scss` |
| 페이지 고유 스타일 | `<style scoped>` |

## 아이콘 패턴

`i-lucide-{name}` 클래스를 바로 사용한다. import 불필요.

```pug
span.i-lucide-shopping-cart.text-xl
span.i-lucide-user.text-lg.text-gray-500
button
  span.i-lucide-plus.mr-1
  | 추가
```

아이콘 목록: https://lucide.dev/icons

## 버튼 사용 규칙

버튼은 **반드시 `AppButton` 컴포넌트**로 사용한다. `button.btn.btn-primary` 같은 raw 버튼을 페이지에 직접 작성하지 않는다. 라벨·아이콘·스타일은 `src/constants/buttonPresets.js` 한 곳에서 관리하고, 페이지는 정의된 이름(`type`)으로 호출한다.

```pug
app-button(type="add" @click="openForm(null)")
app-button(type="save" :label="editing ? '수정' : '추가'" :loading="saving" loading-text="저장 중..." @click="handleSubmit")
```

```js
import AppButton from '@/components/AppButton.vue'
// components: { AppButton, ... }
```

### 정의된 type

| type | 라벨 | 스타일 |
|------|------|--------|
| `add` | 추가 | primary |
| `save` | 저장 | primary |
| `confirm` | 확인 | primary |
| `search` | 검색 | primary |
| `edit` | 수정 | ghost |
| `download` | 다운로드 | ghost |
| `upload` | 업로드 | ghost |
| `cancel` | 취소 | ghost |
| `close` | 닫기 | ghost |
| `delete` | 삭제 | ghost(빨강) |
| `reject` | 거절 | ghost(빨강) |
| `approve` | 승인 | ghost(녹색) |

### props

- `type` (필수): 프리셋 이름
- `label`: 프리셋 라벨 덮어쓰기 (예: `add` + `label="코드 추가"`)
- `variant`: 프리셋 스타일 덮어쓰기 (`primary` / `ghost` / `outline`)
- `loading` + `loadingText`: 로딩 중 비활성화 + 문구 표시
- `disabled`: 비활성화

### 규칙

- 새 버튼이 필요하면 **`buttonPresets.js`에 추가**한 뒤 `type`으로 사용한다. 페이지에 raw 버튼을 만들지 않는다.
- 아이콘이 있는 프리셋을 추가하면 `BUTTON_ICON_NAMES`를 통해 UnoCSS safelist에 자동 등록된다. 단, **`uno.config.js` 변경은 dev 서버 재시작이 필요**하다.
- 테이블/리스트 행 안의 인라인 텍스트 액션(작은 수정/삭제 링크)은 버튼 규칙 대상이 아니다.

## 목록/그리드 화면 규칙

목록은 **`TableGrid` 컴포넌트**로 표시한다. Tabulator를 페이지에서 직접 import하지 않는다(`TableGrid` 내부에서만 사용). 필터는 **`TableFilter`**, 페이징/총건수는 `TableGrid` 내부의 `TableFooter`가 처리한다.

### 화면 레이아웃

- 페이지 루트는 `div.max-w-6xl.mx-auto.px-4.py-12`로 감싼다(일반 페이지와 통일).
- 필터(좌) + 버튼(우)을 한 줄에 배치한다.

```pug
.flex.items-center.justify-between.mb-2
  table-filter(:search="farmerSearch" :filters="farmerFilters" @change="onFilterChange")
  div.flex.gap-2.flex-shrink-0
    app-button(type="add" @click="openForm(null)")

table-grid(ref="grid" :columns="columns" :fetch-fn="loadPage")
```

### 데이터 로딩 두 가지 방식

- **서버 페이징**: `:fetch-fn="loadPage"` 전달. `loadPage(page, limit)`는 `{ items, total }`를 반환. 필터 변경 시 `this.$refs.grid.refresh()` 호출.
- **로컬 데이터**: `:data="items"` 전달. 클라이언트에서 필터링 후 배열을 넘긴다.

```js
async loadPage(page, limit) {
  return fetchList(page, limit, this.filterValues)   // { items, total, page, limit }
}
```

### TableFilter 설정

- `search`: 통합 검색 대상 `[{ label, field }]` → `@change`로 `{ searchText, ...필터값 }` 전달
- `filters`: 체크박스 필터 `[{ field, label, options: [{ label, value }] }]` (다중 선택, 배열로 전달)

### 공통코드 연동

상태/분류처럼 공통코드 기반 컬럼은 `fetchCodesByGroupCode('GROUP_CD')`로 코드를 불러와 필터 옵션과 badge에 사용한다. badge 색상은 코드의 `extraValue`(green/gray/yellow 등)를 쓴다.

## 파일 다운로드(엑셀 등) 규칙

서버에서 생성한 파일은 **API로 받아 다운로드**한다. `responseType: 'blob'`을 쓰면 응답 인터셉터가 언래핑하지 않고 응답 객체를 그대로 반환한다(헤더 접근 가능).

```js
// api
export function exportFarmersExcel(filters = {}) {
  const params = {}
  if (filters.searchText) params.keyword = filters.searchText
  if (filters.status?.length) params.status = filters.status.join(',')
  return client.get('/admin/farmers/export', { params, responseType: 'blob' })
}

// page — 다운로드 트리거 + 파일명 처리
import { downloadBlob, filenameFromResponse } from '@/utils/download'

async exportExcel() {
  const res = await exportFarmersExcel(this.filterValues)
  const filename = filenameFromResponse(res, `${this.pageTitle}.xlsx`)
  downloadBlob(res.data, filename)
}
```

규칙:

- **파일명은 백엔드의 `Content-Disposition` 헤더에서 가져온다.** 헤더가 없으면(null) **페이지 타이틀(`pageTitle`)을 폴백**으로 쓴다. 그래서 페이지 제목은 `data().pageTitle`로 선언하고 `h1`도 이 값을 쓴다.
- 백엔드는 cross-origin에서 헤더를 읽을 수 있도록 CORS `exposedHeaders: ['Content-Disposition']`를 설정해야 한다. 한글 파일명은 `filename*=UTF-8''${encodeURIComponent(name)}` 형식을 쓴다.
- 다운로드(export)는 **목록 조회와 동일한 검색/필터 조건을 전달**하되 **페이징 없이 전체**를 내보낸다.

## 파일 업로드 규칙

업로드는 **`FileUpload` 컴포넌트**로 처리한다. `v-model`로 `fileGroupId`를 양방향 바인딩하며, 그룹이 없으면 첫 업로드 시 자동 생성한다.

```pug
file-upload(v-model="form.fileGroupId" ref-type="VILLAGE" multiple)
```

- `ref-type`: `PRODUCT` | `FARMER` | `VILLAGE` | `BOARD`
- 모든 파일 API는 인증이 필요하다.

## 비동기 코드 작성 규칙

**규칙 1 — await는 반드시 try/catch, loading/error 상태 함께 선언**

```js
data() {
  return { items: [], loading: false, error: null }
},
async mounted() {
  this.loading = true
  try {
    this.items = await fetchItems()
  } catch (e) {
    this.error = e.message
  } finally {
    this.loading = false
  }
},
```

**규칙 2 — 독립 요청은 Promise.all로 병렬 처리**

```js
async mounted() {
  this.loading = true
  try {
    const [products, farmers] = await Promise.all([fetchProducts(), fetchFarmers()])
    this.products = products
    this.farmers = farmers
  } catch (e) {
    this.error = e.message
  } finally {
    this.loading = false
  }
},
```

**규칙 3 — .then()/.catch() 대신 async/await 일관 사용**

```js
// ❌
fetchItems().then(data => { this.items = data }).catch(e => { this.error = e.message })

// ✓
try { this.items = await fetchItems() } catch (e) { this.error = e.message }
```

**규칙 4 — computed는 동기 전용, 비동기 금지**

```js
// ❌ computed에 async 불가
computed: {
  async filteredItems() { return await fetch(...) }
}

// ✓ mounted/methods에서 처리 후 data에 저장
```

## 인증 및 토큰 처리

### 토큰 저장

토큰은 단순 문자열로 취급한다. 디코딩·파싱 금지. JWT 관련 패키지 사용 금지.

```js
// 저장 (로그인 성공 시)
authStore.setToken(user, accessToken, refreshToken)
// → localStorage에 'accessToken', 'refreshToken' 키로 저장

// 로그아웃 시
authStore.logout()
// → localStorage에서 두 토큰 모두 제거
```

### 토큰 만료 처리

클라이언트에서 만료 시간을 직접 체크하지 않는다. 서버의 401 응답에 의존한다.

```
API 요청 → 서버 401 응답
  ├─ /auth/login, /auth/register → 에러만 반환 (redirect 없음)
  ├─ refreshToken 있음 → POST /auth/refresh
  │     ├─ 성공 → 새 토큰 저장 + 원래 요청 자동 재시도
  │     └─ 실패 → logout() + /auth/login 이동
  └─ refreshToken 없음 → logout() + /auth/login 이동
```

### 로그인 응답 구조

```js
// POST /auth/login 응답 (data 언래핑 후)
{
  accessToken: 'eyJ...',
  refreshToken: 'a3f9...',
  user: { id, loginId, name, role }
}
```

### 페이지 새로고침 시 인증 복원

`main.js`에서 앱 마운트 전 `restoreUser()` 호출:

```js
// accessToken 있으면 GET /auth/me → user 복원
// 실패(401) 시 → 인터셉터가 refresh 시도 → 실패 시 logout
auth.restoreUser().finally(() => app.mount('#app'))
```

## API 메서드 네이밍 규칙

HTTP method를 접두어로 사용한다.

| HTTP method | 접두어 | 용도 | 예시 |
|-------------|--------|------|------|
| GET | `fetch` | 목록/상세 조회 | `fetchList()`, `fetchGroups()`, `fetchDetail(id)` |
| POST | `post` | 생성 | `postGroup(data)`, `postCode(data)` |
| PUT | `put` | 수정 | `putGroup(id, data)`, `putCode(id, data)` |
| DELETE | `delete` | 삭제 | `deleteGroup(id)`, `deleteCode(id)` |

- 리스트 그리드가 1개인 페이지: `fetchList()`
- 리스트 그리드가 2개 이상인 페이지: 대상명 사용 (`fetchGroups()`, `fetchCodes()`)
- `save`, `create`, `update` 등 모호한 동사는 사용하지 않는다.

## 컴포넌트 구조

```vue
<template lang="pug">
div.container
  h1 제목
</template>

<script>
import { mapStores } from 'pinia'
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'ComponentName',
  data() {
    return { loading: false, error: null }
  },
  computed: {
    ...mapStores(useAuthStore),
  },
  async mounted() {
    this.loading = true
    try {
      // 데이터 로딩
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
  methods: {},
}
</script>

<style lang="scss" scoped>
</style>
```

## Pug 클래스 주의사항

콜론이 포함된 클래스(`hover:`, `md:`, `focus:`)는 Pug 점 표기법 대신 `class=""` 속성으로 작성한다.

```pug
// ❌ 파싱 오류
a.hover:text-green-700

// ✓ 올바른 방법
a(class="hover:text-green-700")
a.text-gray-600(class="hover:text-green-700")
```

## 코드 포맷 규칙

이 프로젝트는 Prettier + ESLint를 사용한다. 코드 작성 시 아래 규칙을 반드시 따를 것.

### Prettier (`.prettierrc`)

- 세미콜론 없음 (`semi: false`)
- 작은따옴표 사용 (`singleQuote: true`)
- trailing comma 사용 (`trailingComma: "all"`)
- 줄 너비 120자 (`printWidth: 120`)
- 들여쓰기 2칸 (`tabWidth: 2`)
- 화살표 함수 괄호 항상 사용 (`arrowParens: "always"`)

### ESLint (`eslint.config.js`)

- **import 순서**: `vue` → `pinia` → 외부 모듈 → `@/api/` → `@/` → 상대경로. 그룹 사이에 빈 줄 삽입.
- **Vue 컴포넌트 속성 순서**: `name` → `mixins` → `components` → `directives` → `props` → `computed` → `watch` → `emits` → `LIFECYCLE_HOOKS` → `data` → `methods`

```bash
pnpm lint        # ESLint 검사
pnpm lint:fix    # ESLint 자동 수정
pnpm format      # Prettier 포맷
```

## 명령어

```bash
pnpm dev      # 개발 서버
pnpm build    # 프로덕션 빌드
```