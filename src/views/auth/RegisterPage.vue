<template lang="pug">
div.max-w-md.mx-auto.px-4.py-16
  h1.text-2xl.font-bold.text-center.mb-8 회원가입
  form.space-y-4(@submit.prevent="handleRegister")
    div
      label.text-sm.text-gray-600.block.mb-1
        | 이름&nbsp;
        span.text-red-500 *
      input.w-full.border.border-gray-200.rounded-lg.px-3.text-sm(
        class="py-2.5 focus:outline-none focus:border-green-500"
        v-model="form.name" type="text" required placeholder="이름을 입력하세요"
      )
    div
      label.text-sm.text-gray-600.block.mb-1
        | 로그인 아이디&nbsp;
        span.text-red-500 *
      input.w-full.border.border-gray-200.rounded-lg.px-3.text-sm(
        class="py-2.5 focus:outline-none focus:border-green-500"
        v-model="form.loginId" type="text" required placeholder="아이디를 입력하세요"
      )
    div
      label.text-sm.text-gray-600.block.mb-1
        | 비밀번호&nbsp;
        span.text-red-500 *
      input.w-full.border.border-gray-200.rounded-lg.px-3.text-sm(
        class="py-2.5 focus:outline-none focus:border-green-500"
        v-model="form.password" type="password" required placeholder="비밀번호를 입력하세요"
      )
    div
      label.text-sm.text-gray-600.block.mb-1
        | 비밀번호 확인&nbsp;
        span.text-red-500 *
      input.w-full.border.border-gray-200.rounded-lg.px-3.text-sm(
        class="py-2.5 focus:outline-none focus:border-green-500"
        v-model="form.passwordConfirm" type="password" required placeholder="비밀번호를 다시 입력하세요"
      )
    div
      label.text-sm.text-gray-600.block.mb-1 이메일
      input.w-full.border.border-gray-200.rounded-lg.px-3.text-sm(
        class="py-2.5 focus:outline-none focus:border-green-500"
        v-model="form.email" type="email" placeholder="이메일을 입력하세요 (선택)"
      )
    div
      label.text-sm.text-gray-600.block.mb-1 전화번호
      input.w-full.border.border-gray-200.rounded-lg.px-3.text-sm(
        class="py-2.5 focus:outline-none focus:border-green-500"
        v-model="form.phone" type="tel" placeholder="전화번호를 입력하세요 (선택)"
      )
    div
      label.text-sm.text-gray-600.block.mb-2 가입 유형
      .flex.gap-4
        label.flex.items-center.gap-2.cursor-pointer
          input.accent-green-700(v-model="form.role" type="radio" value="user")
          span.text-sm 일반 회원
        label.flex.items-center.gap-2.cursor-pointer
          input.accent-green-700(v-model="form.role" type="radio" value="farmer")
          span.text-sm 농민 (승인 필요)
    p.text-red-500.text-sm(v-if="error") {{ error }}
    button.w-full.bg-green-700.text-white.py-3.rounded-lg.font-semibold(class="hover:bg-green-800" type="submit") 회원가입
  p.text-center.text-sm.text-gray-500.mt-6
    | 이미 계정이 있으신가요?&nbsp;
    router-link.text-green-700.font-medium(to="/auth/login") 로그인
</template>

<script>
import { register } from '@/api/authApi'

export default {
  name: 'RegisterPage',
  data() {
    return {
      form: {
        name: '',
        loginId: '',
        password: '',
        passwordConfirm: '',
        email: '',
        phone: '',
        role: 'user',
      },
      error: '',
    }
  },
  methods: {
    async handleRegister() {
      this.error = ''
      if (this.form.password !== this.form.passwordConfirm) {
        this.error = '비밀번호가 일치하지 않습니다.'
        return
      }
      try {
        const { name, loginId, password, email, phone, role } = this.form
        await register({ name, loginId, password, email, phone, role })
        this.$router.push({ name: 'login' })
      } catch (e) {
        this.error = e.message
      }
    },
  },
}
</script>
