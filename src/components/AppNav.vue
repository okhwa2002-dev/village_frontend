<template lang="pug">
nav.fixed.top-0.left-0.right-0.z-50.bg-white.border-b.border-gray-200.h-14
  .max-w-6xl.mx-auto.px-4.h-full.flex.items-center.justify-between
    router-link(to="/")
      img.h-12.object-contain(:src="logoImg" alt="마을마켓")

    .flex.items-center.gap-4
      router-link.text-sm.text-gray-600(class="hover:text-green-700" to="/village") 마을소개
      router-link.text-sm.text-gray-600(class="hover:text-green-700" to="/shop") 상품
      router-link.text-sm.text-gray-600(class="hover:text-green-700" to="/farmers") 농민

    .flex.items-center.gap-3
      router-link.relative.text-gray-600(class="hover:text-green-700" to="/cart")
        span.i-lucide-shopping-cart.text-xl
        span.absolute.bg-green-600.text-white.text-xs.rounded-full.w-4.h-4.flex.items-center.justify-center(
          class="-top-1.5 -right-1.5"
          v-if="cartStore.totalCount > 0"
        ) {{ cartStore.totalCount }}

      template(v-if="authStore.isLoggedIn")
        router-link.text-sm.text-gray-600(class="hover:text-green-700" to="/my/orders") 마이페이지
        router-link.text-sm.text-gray-600(
          class="hover:text-green-700"
          v-if="authStore.user?.role === 'admin'"
          to="/admin"
        ) 관리자
        button.text-sm.text-gray-400(class="hover:text-red-500" @click="authStore.logout()") 로그아웃

      template(v-else)
        router-link.text-sm.text-gray-600(class="hover:text-green-700" to="/auth/login") 로그인
        router-link.text-sm.bg-green-700.text-white.px-3.rounded-md(
          class="py-1.5 hover:bg-green-800"
          to="/auth/register"
        ) 회원가입
</template>

<script>
import { mapStores } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import logoImg from '@/assets/logo.png'

export default {
  name: 'AppNav',
  data() {
    return { logoImg }
  },
  computed: {
    ...mapStores(useAuthStore, useCartStore),
  },
}
</script>
