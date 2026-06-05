<template lang="pug">
div.flex.min-h-screen
  aside.w-56.bg-gray-800.text-white.flex-shrink-0.flex.flex-col
    div.p-4.text-lg.font-bold.border-b.border-gray-700 관리자
    nav.p-2.flex-1
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin") 대시보드
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin/farmers") 농민 관리
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin/products") 상품 관리
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin/orders") 주문 관리
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin/village") 마을 관리
      button.flex.items-center.justify-between.w-full.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" @click="settingsOpen = !settingsOpen")
        span 설정
        span.i-lucide-chevron-down.text-base.transition-transform.duration-200(:class="{ 'rotate-180': settingsOpen }")
      div(v-show="settingsOpen")
        router-link.block.pl-6.pr-3.py-2.rounded.text-sm.text-gray-400(class="hover:bg-gray-700 hover:text-gray-200" to="/admin/settings/codes") 코드 관리
        router-link.block.pl-6.pr-3.py-2.rounded.text-sm.text-gray-400(class="hover:bg-gray-700 hover:text-gray-200" to="/admin/settings/menus") 메뉴 관리
        router-link.block.pl-6.pr-3.py-2.rounded.text-sm.text-gray-400(class="hover:bg-gray-700 hover:text-gray-200" to="/admin/settings/organizations") 조직 관리
        router-link.block.pl-6.pr-3.py-2.rounded.text-sm.text-gray-400(class="hover:bg-gray-700 hover:text-gray-200" to="/admin/settings/permissions") 권한 관리
    div.p-2.border-t.border-gray-700
      router-link.flex.items-center.gap-2.px-3.py-2.rounded.text-sm.text-gray-400(class="hover:bg-gray-700 hover:text-white" to="/")
        span.i-lucide-house.text-base
        | 메인으로
      button.flex.items-center.gap-2.px-3.py-2.rounded.text-sm.text-gray-400.w-full(class="hover:bg-gray-700 hover:text-white" @click="handleLogout")
        span.i-lucide-log-out.text-base
        | 로그아웃
  main.flex-1.p-8
    slot
</template>

<script>
import { mapStores } from 'pinia'

import { logout } from '@/api/authApi'

import { useAuthStore } from '@/stores/auth'

export default {
  name: 'AdminLayout',
  computed: {
    ...mapStores(useAuthStore),
  },
  data() {
    return { settingsOpen: false }
  },
  methods: {
    async handleLogout() {
      try {
        await logout(this.authStore.refreshToken)
      } finally {
        this.authStore.logout()
        this.$router.push({ name: 'home' })
      }
    },
  },
}
</script>
