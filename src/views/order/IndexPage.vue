<script setup lang="ts">
import { RouterLink } from "vue-router";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-bold mb-8">주문 / 결제</h1>

    <section class="mb-8">
      <h2 class="text-lg font-semibold mb-4">배송 정보</h2>
      <div class="bg-gray-50 rounded-xl p-4 space-y-3">
        <div>
          <label class="text-sm text-gray-500 block mb-1">받는 분</label>
          <input type="text" placeholder="이름" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label class="text-sm text-gray-500 block mb-1">주소</label>
          <input type="text" placeholder="주소" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label class="text-sm text-gray-500 block mb-1">연락처</label>
          <input type="tel" placeholder="연락처" class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
        </div>
      </div>
    </section>

    <section class="mb-8">
      <h2 class="text-lg font-semibold mb-4">주문 상품 ({{ cart.items.length }})</h2>
      <div class="divide-y divide-gray-100">
        <div v-for="item in cart.items" :key="item.id" class="flex items-center justify-between py-3">
          <span class="text-sm">{{ item.name }} x{{ item.quantity }}</span>
          <span class="text-sm font-medium">{{ (item.price * item.quantity).toLocaleString() }}원</span>
        </div>
      </div>
    </section>

    <div class="flex justify-between text-lg font-bold mb-6">
      <span>결제 금액</span>
      <span class="text-green-700">{{ cart.totalPrice.toLocaleString() }}원</span>
    </div>

    <RouterLink to="/order/complete"
      class="block w-full bg-green-700 text-white text-center py-3 rounded-lg font-semibold hover:bg-green-800">
      결제하기
    </RouterLink>
  </div>
</template>
