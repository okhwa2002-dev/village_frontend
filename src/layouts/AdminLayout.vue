<script setup lang="ts">
import { RouterLink } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const auth = useAuthStore();

const navItems = [
  { to: "/admin", label: "대시보드" },
  { to: "/admin/farmers", label: "농민 관리" },
  { to: "/admin/products", label: "상품 관리" },
  { to: "/admin/orders", label: "주문 관리" },
  { to: "/admin/village", label: "마을 관리" },
];
</script>

<template>
  <div class="min-h-screen flex font-sans bg-gray-100">
    <aside class="w-56 bg-white border-r border-gray-200 flex flex-col shrink-0">
      <div class="h-14 flex items-center px-4 border-b border-gray-200">
        <RouterLink to="/" class="font-bold text-green-700">마을마켓</RouterLink>
        <span class="ml-2 text-xs text-gray-400">관리자</span>
      </div>
      <nav class="flex-1 py-4">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-700"
          active-class="bg-green-50 text-green-700 font-medium"
          exact-active-class="bg-green-50 text-green-700 font-medium"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
      <div class="p-4 border-t border-gray-200">
        <p class="text-xs text-gray-500 mb-2">{{ auth.user?.name }}</p>
        <button @click="auth.logout()" class="text-xs text-gray-400 hover:text-red-500">로그아웃</button>
      </div>
    </aside>
    <div class="flex-1 flex flex-col overflow-hidden">
      <main class="flex-1 overflow-auto p-6">
        <slot />
      </main>
    </div>
  </div>
</template>
