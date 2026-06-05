<template lang="pug">
nav.fixed.top-0.left-0.right-0.z-50.bg-white.border-b.border-gray-200.h-14
  .max-w-6xl.mx-auto.px-4.h-full.flex.items-center.justify-between
    .flex.items-center.gap-4
      router-link(to="/")
        img.h-12.object-contain(:src="logoImg" alt="마을마켓")
      .flex.items-center.gap-4(@mouseenter="openMenu" @mouseleave="scheduleClose")
        button.nav-group-btn(
          v-for="group in navGroups"
          :key="group.groupId"
          @click="openMenu"
        )
          span(v-if="group.groupIcon" :class="iconClass(group.groupIcon)")
          | {{ group.groupName }}

    .flex.items-center.gap-3
      router-link.relative.text-gray-600(class="hover:text-green-700" to="/cart")
        span.i-lucide-shopping-cart.text-xl
        span.absolute.bg-green-600.text-white.text-xs.rounded-full.w-4.h-4.flex.items-center.justify-center(
          class="-top-1.5 -right-1.5"
          v-if="cartStore.totalCount > 0"
        ) {{ cartStore.totalCount }}

      template(v-if="authStore.isLoggedIn")
        router-link.text-sm.text-gray-600(class="hover:text-green-700" to="/my/orders") 마이페이지
        button.text-sm.text-gray-400(class="hover:text-red-500" @click="handleLogout") 로그아웃

      template(v-else)
        router-link.text-sm.text-gray-600(class="hover:text-green-700" to="/auth/login") 로그인
        router-link.text-sm.bg-green-700.text-white.px-3.rounded-md(
          class="py-1.5 hover:bg-green-800"
          to="/auth/register"
        ) 회원가입

app-menu-overlay(
  :visible="menuOpen"
  :menus="menus"
  @close="closeMenu"
  @panel-enter="openMenu"
  @panel-leave="scheduleClose"
)
</template>

<script>
import { mapStores } from 'pinia'

import { fetchPublicMenus } from '@/api/menuApi'

import logoImg from '@/assets/logo.png'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { iconClass } from '@/utils/icon'

import AppMenuOverlay from './AppMenuOverlay.vue'

export default {
  name: 'AppNav',
  components: { AppMenuOverlay },
  computed: {
    ...mapStores(useAuthStore, useCartStore),
    navGroups() {
      const isAdmin = this.authStore.user?.role === 'ADMIN'
      return this.menus.filter((g) => {
        if (g.groupUseYn !== 'Y') return false
        if (g.groupName === '마이페이지') return false
        const hasAdminMenu = g.menus.some((m) => m.path && m.path.startsWith('/admin'))
        if (hasAdminMenu) return isAdmin
        return true
      })
    },
  },
  async mounted() {
    try {
      this.menus = await fetchPublicMenus()
    } catch {
      this.menus = []
    }
  },
  beforeUnmount() {
    if (this.closeTimer) clearTimeout(this.closeTimer)
  },
  data() {
    return {
      logoImg,
      menuOpen: false,
      menus: [],
      closeTimer: null,
    }
  },
  methods: {
    iconClass,
    openMenu() {
      if (this.closeTimer) clearTimeout(this.closeTimer)
      this.menuOpen = true
    },
    scheduleClose() {
      if (this.closeTimer) clearTimeout(this.closeTimer)
      this.closeTimer = setTimeout(() => {
        this.menuOpen = false
      }, 150)
    },
    closeMenu() {
      if (this.closeTimer) clearTimeout(this.closeTimer)
      this.menuOpen = false
    },
    handleLogout() {
      this.authStore.logout()
      this.$router.push({ name: 'home' })
    },
  },
}
</script>

<style>
.nav-group-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.875rem;
  font-family: 'Noto Sans KR', sans-serif;
  color: #374151;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  padding: 4px 2px;
}
.nav-group-btn:hover {
  color: #16a34a;
  border-bottom-color: #16a34a;
}
</style>
