import router from '@/router'
import { useAuthStore } from '@/stores/auth'

import client from './client'

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

client.interceptors.response.use(
  (response) => {
    // 파일 다운로드(blob)는 헤더(파일명 등)가 필요하므로 응답 객체 전체를 반환한다.
    if (response.config?.responseType === 'blob') return response
    return response.data.data
  },
  async (error) => {
    const url = error.config?.url ?? ''
    const message = error.response?.data?.message ?? error.message ?? '요청에 실패했습니다.'

    // 로그인·회원가입 401은 redirect 없이 그냥 에러 반환
    if (url === '/auth/login' || url === '/auth/register') {
      return Promise.reject(new Error(message))
    }

    if (error.response?.status === 401 && !error.config?._retry) {
      const refreshToken = localStorage.getItem('refreshToken')

      // refreshToken이 있고, refresh 엔드포인트가 아닐 때만 갱신 시도
      if (refreshToken && url !== '/auth/refresh') {
        error.config._retry = true
        try {
          const data = await client.post('/auth/refresh', { refreshToken })
          localStorage.setItem('accessToken', data.accessToken)
          localStorage.setItem('refreshToken', data.refreshToken)
          const store = useAuthStore()
          store.accessToken = data.accessToken
          store.refreshToken = data.refreshToken
          error.config.headers.Authorization = `Bearer ${data.accessToken}`
          return client(error.config)
        } catch {
          // refresh 실패 → 아래 logout 처리
        }
      }

      useAuthStore().logout()
      router.push({ name: 'login' })
    }

    return Promise.reject(new Error(message))
  },
)

export default client