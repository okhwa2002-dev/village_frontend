<script setup lang="ts">
import { RouterLink } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";
import logoImg from "@/assets/logo.png";

const auth = useAuthStore();
const cart = useCartStore();
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 h-14">
    <div class="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
      <RouterLink to="/"><img :src="logoImg" alt="마을마켓" class="h-12 object-contain" /></RouterLink>

      <div class="flex items-center gap-4">
        <RouterLink to="/village" class="text-sm text-gray-600 hover:text-green-700">마을소개</RouterLink>
        <RouterLink to="/shop" class="text-sm text-gray-600 hover:text-green-700">상품</RouterLink>
        <RouterLink to="/farmers" class="text-sm text-gray-600 hover:text-green-700">농민</RouterLink>
      </div>

      <div class="flex items-center gap-3">
        <RouterLink to="/cart" class="relative text-gray-600 hover:text-green-700">
          <span class="i-lucide-shopping-cart text-xl"></span>
          <span v-if="cart.totalCount > 0"
            class="absolute -top-1.5 -right-1.5 bg-green-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            {{ cart.totalCount }}
          </span>
        </RouterLink>

        <template v-if="auth.isLoggedIn">
          <RouterLink to="/my/orders" class="text-sm text-gray-600 hover:text-green-700">마이페이지</RouterLink>
          <RouterLink v-if="auth.user?.role === 'admin'" to="/admin"
            class="text-sm text-gray-600 hover:text-green-700">관리자</RouterLink>
          <button @click="auth.logout()" class="text-sm text-gray-400 hover:text-red-500">로그아웃</button>
        </template>
        <template v-else>
          <RouterLink to="/auth/login" class="text-sm text-gray-600 hover:text-green-700">로그인</RouterLink>
          <RouterLink to="/auth/register"
            class="text-sm bg-green-700 text-white px-3 py-1.5 rounded-md hover:bg-green-800">회원가입</RouterLink>
        </template>
      </div>
    </div>
  </nav>
</template>
