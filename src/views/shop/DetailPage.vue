<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-10">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div class="bg-gray-100 rounded-xl h-80 flex items-center justify-center text-gray-400">
        상품 이미지
      </div>
      <div>
        <p class="text-sm text-green-600 mb-1">채소</p>
        <h1 class="text-2xl font-bold mb-2">상품명</h1>
        <p class="text-gray-500 text-sm mb-4">농민명</p>
        <p class="text-3xl font-bold text-green-700 mb-6">0 원</p>
        <p class="text-gray-600 text-sm mb-8">상품 설명이 표시됩니다.</p>
        <div class="flex gap-3">
          <button class="flex-1 bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800">
            장바구니
          </button>
          <button class="flex-1 border border-green-700 text-green-700 py-3 rounded-lg font-semibold hover:bg-green-50">
            바로 구매
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
