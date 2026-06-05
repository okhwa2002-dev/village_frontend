<template lang="pug">
div.max-w-md.mx-auto.px-4.py-16
  h1.text-2xl.font-bold.text-center.mb-8 로그인
  form.space-y-4(@submit.prevent="handleLogin")
    div
      label.text-sm.text-gray-600.block.mb-1 아이디
      input.w-full.border.border-gray-200.rounded-lg.px-3.text-sm(
        class="py-2.5 focus:outline-none focus:border-green-500"
        v-model="loginId" type="text" required placeholder="아이디를 입력하세요"
      )
    div
      label.text-sm.text-gray-600.block.mb-1 비밀번호
      input.w-full.border.border-gray-200.rounded-lg.px-3.text-sm(
        class="py-2.5 focus:outline-none focus:border-green-500"
        v-model="password" type="password" required placeholder="비밀번호를 입력하세요"
      )
    p.text-red-500.text-sm(v-if="error") {{ error }}
    button.w-full.bg-green-700.text-white.py-3.rounded-lg.font-semibold(class="hover:bg-green-800" type="submit") 로그인
  p.text-center.text-sm.text-gray-500.mt-6
    | 계정이 없으신가요?&nbsp;
    router-link.text-green-700.font-medium(to="/auth/register") 회원가입
</template>

<script>
import { mapStores } from 'pinia'

import { login } from '@/api/authApi'

import { useAuthStore } from '@/stores/auth'
import { toast } from '@/utils/toast'

export default {
  name: 'LoginPage',
  computed: {
    ...mapStores(useAuthStore),
  },
  data() {
    return { loginId: '', password: '', error: '' }
  },
  methods: {
    async handleLogin() {
      this.error = ''
      if (!this.loginId.trim() || !this.password) {
        toast('아이디 또는 비밀번호를 확인해주세요.')
        return
      }
      try {
        const { user, accessToken, refreshToken } = await login(this.loginId, this.password)
        this.authStore.setToken(user, accessToken, refreshToken)
        const redirect = this.$route.query.redirect
        this.$router.push(redirect ?? '/')
      } catch (e) {
        this.error = e.message
      }
    },
  },
}
</script>
