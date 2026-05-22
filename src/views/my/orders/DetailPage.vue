<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-bold mb-8">주문 상세</h1>

    <div class="bg-gray-50 rounded-xl p-6 space-y-4">
      <div class="flex justify-between">
        <span class="text-sm text-gray-500">주문 번호</span>
        <span class="text-sm font-medium">{{ route.params.id }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-sm text-gray-500">주문 상태</span>
        <span class="text-sm font-medium text-green-700">확인 중</span>
      </div>
    </div>
  </div>
</template>
