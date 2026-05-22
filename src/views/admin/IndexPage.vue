<template>
  <div>
    <h1 class="text-2xl font-bold mb-8">대시보드</h1>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div v-for="card in cards" :key="card.label" class="bg-white rounded-xl p-5 shadow-sm">
        <p class="text-sm text-gray-500 mb-1">{{ card.label }}</p>
        <p class="text-2xl font-bold text-green-700">{{ card.value }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const cards = [
  { label: "전체 농민", value: "-" },
  { label: "전체 상품", value: "-" },
  { label: "오늘 주문", value: "-" },
  { label: "대기 중 승인", value: "-" },
];
</script>
