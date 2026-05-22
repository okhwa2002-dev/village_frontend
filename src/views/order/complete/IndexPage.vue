<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="max-w-md mx-auto px-4 py-20 text-center">
    <div class="i-lucide-circle-check text-6xl text-green-600 mx-auto mb-6"></div>
    <h1 class="text-2xl font-bold mb-2">주문이 완료되었습니다</h1>
    <p class="text-gray-500 mb-8">주문 내역은 마이페이지에서 확인하실 수 있습니다</p>
    <div class="flex gap-3 justify-center">
      <RouterLink to="/my/orders" class="bg-green-700 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-green-800">
        주문 내역 보기
      </RouterLink>
      <RouterLink to="/shop" class="border border-gray-300 text-gray-600 px-6 py-2.5 rounded-lg hover:bg-gray-50">
        쇼핑 계속하기
      </RouterLink>
    </div>
  </div>
</template>
