<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <div>
    <section class="bg-green-700 text-white py-20 px-4 text-center">
      <h1 class="text-4xl font-bold mb-4">자연이 키운 신선함을<br>농민에게 직접</h1>
      <p class="text-green-200 mb-8">마을 농민들이 직접 재배한 신선한 농산물을 만나보세요</p>
      <RouterLink to="/shop" class="bg-white text-green-700 font-semibold px-6 py-3 rounded-lg hover:bg-green-50">
        쇼핑 시작하기
      </RouterLink>
    </section>

    <section class="max-w-6xl mx-auto px-4 py-16">
      <h2 class="text-2xl font-bold text-center mb-10">왜 마을마켓인가요?</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="text-center p-6">
          <div class="i-lucide-leaf text-4xl text-green-600 mx-auto mb-4"></div>
          <h3 class="font-semibold mb-2">신선한 농산물</h3>
          <p class="text-sm text-gray-500">수확 당일 배송되는 신선한 농산물</p>
        </div>
        <div class="text-center p-6">
          <div class="i-lucide-handshake text-4xl text-green-600 mx-auto mb-4"></div>
          <h3 class="font-semibold mb-2">농민 직거래</h3>
          <p class="text-sm text-gray-500">중간 유통 없이 농민과 직접 거래</p>
        </div>
        <div class="text-center p-6">
          <div class="i-lucide-truck text-4xl text-green-600 mx-auto mb-4"></div>
          <h3 class="font-semibold mb-2">빠른 배송</h3>
          <p class="text-sm text-gray-500">전국 어디서나 신속하게 배송</p>
        </div>
      </div>
    </section>
  </div>
</template>
