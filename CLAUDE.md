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