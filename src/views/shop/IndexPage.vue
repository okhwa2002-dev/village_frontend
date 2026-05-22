<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";

const categories = ["전체", "채소", "과일", "곡물", "기타"];
const selectedCategory = ref("전체");
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-bold mb-6">상품 목록</h1>

    <div class="flex gap-2 mb-8 flex-wrap">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="selectedCategory = cat"
        :class="[
          'px-4 py-1.5 rounded-full text-sm border',
          selectedCategory === cat
            ? 'bg-green-700 text-white border-green-700'
            : 'text-gray-600 border-gray-300 hover:border-green-500'
        ]"
      >
        {{ cat }}
      </button>
    </div>

    <div class="text-center py-20 text-gray-400">
      <div class="i-lucide-package text-5xl mx-auto mb-4"></div>
      <p>상품을 불러오는 중...</p>
    </div>
  </div>
</template>
