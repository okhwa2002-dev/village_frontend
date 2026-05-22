<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-10">
    <div class="flex items-center gap-6 mb-10">
      <div class="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
        <span class="i-lucide-user text-4xl"></span>
      </div>
      <div>
        <h1 class="text-2xl font-bold">농민명</h1>
        <p class="text-gray-500 text-sm mt-1">주요 작물: 미정</p>
        <p class="text-gray-600 text-sm mt-2">농장 소개가 표시됩니다.</p>
      </div>
    </div>

    <h2 class="text-xl font-bold mb-4">판매 상품</h2>
    <div class="text-center py-16 text-gray-400">
      <p>상품을 불러오는 중...</p>
    </div>
  </div>
</template>
