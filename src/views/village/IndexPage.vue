<template>
  <div class="max-w-4xl mx-auto px-4 py-12">
    <h1 class="text-3xl font-bold mb-2">마을 소개</h1>
    <p class="text-gray-500 mb-10">우리 마을을 소개합니다</p>

    <div class="rounded-xl overflow-hidden bg-gray-100 h-64 mb-10 flex items-center justify-center text-gray-400">
      마을 사진
    </div>

    <section class="mb-10">
      <h2 class="text-xl font-bold mb-4">마을 이야기</h2>
      <p class="text-gray-600 leading-relaxed">
        아름다운 자연 속에 자리한 우리 마을은 오랜 역사와 전통을 간직한 농촌 마을입니다.
        맑은 공기와 깨끗한 물, 비옥한 토지에서 다양한 농산물을 재배하고 있습니다.
      </p>
    </section>

    <section class="mb-10">
      <h2 class="text-xl font-bold mb-4">마을 특산물</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="item in ['쌀', '배추', '사과', '고추']" :key="item"
          class="bg-green-50 rounded-lg p-4 text-center text-sm font-medium text-green-700">
          {{ item }}
        </div>
      </div>
    </section>

    <section>
      <h2 class="text-xl font-bold mb-4">찾아오시는 길</h2>
      <div class="rounded-xl overflow-hidden mb-3" style="height: 350px;">
        <iframe
          :src="mapUrl"
          width="100%"
          height="100%"
          style="border: 0;"
          allowfullscreen
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        />
      </div>
      <p class="flex items-center gap-2 text-gray-600 text-sm">
        <span class="i-lucide-map-pin text-green-700" />
        {{ VILLAGE_ADDRESS }}
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
const VILLAGE_ADDRESS = '강원도 평창군 대화면'
const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(VILLAGE_ADDRESS)}&output=embed`
</script>
