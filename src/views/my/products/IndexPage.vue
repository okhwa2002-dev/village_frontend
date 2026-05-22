<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-10">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-bold">내 상품 관리</h1>
      <button class="bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-800">
        + 상품 등록
      </button>
    </div>

    <div class="text-center py-20 text-gray-400">
      <div class="i-lucide-package text-5xl mx-auto mb-4"></div>
      <p>등록된 상품이 없습니다</p>
    </div>
  </div>
</template>
