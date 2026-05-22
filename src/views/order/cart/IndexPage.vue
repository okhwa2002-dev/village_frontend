<script setup lang="ts">
import { RouterLink } from "vue-router";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-bold mb-8">장바구니</h1>

    <div v-if="cart.items.length === 0" class="text-center py-20 text-gray-400">
      <div class="i-lucide-shopping-cart text-5xl mx-auto mb-4"></div>
      <p class="mb-4">장바구니가 비어있습니다</p>
      <RouterLink to="/shop" class="text-green-700 underline text-sm">쇼핑 계속하기</RouterLink>
    </div>

    <div v-else>
      <div class="divide-y divide-gray-100">
        <div v-for="item in cart.items" :key="item.id" class="flex items-center gap-4 py-4">
          <div class="w-16 h-16 bg-gray-100 rounded-lg shrink-0"></div>
          <div class="flex-1">
            <p class="font-medium">{{ item.name }}</p>
            <p class="text-sm text-gray-500">{{ item.price.toLocaleString() }}원</p>
          </div>
          <p class="font-semibold">x{{ item.quantity }}</p>
        </div>
      </div>
      <div class="border-t border-gray-200 pt-4 mt-4">
        <div class="flex justify-between text-lg font-bold mb-6">
          <span>합계</span>
          <span class="text-green-700">{{ cart.totalPrice.toLocaleString() }}원</span>
        </div>
        <RouterLink to="/order" class="block w-full bg-green-700 text-white text-center py-3 rounded-lg font-semibold hover:bg-green-800">
          주문하기
        </RouterLink>
      </div>
    </div>
  </div>
</template>
