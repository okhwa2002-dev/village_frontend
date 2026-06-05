<template lang="pug">
div.max-w-6xl.mx-auto.px-4.py-12
  h1.text-2xl.font-bold.mb-6 관리자 대시보드
  .grid.grid-cols-2.gap-4(class="md:grid-cols-4")
    .bg-white.rounded-lg.border.p-4.text-center(v-for="card in cards" :key="card.label")
      p.text-3xl.font-bold.text-green-700 {{ card.value }}
      p.text-sm.text-gray-500.mt-1 {{ card.label }}
</template>

<script>
export default {
  name: 'AdminPage',
  data() {
    return {
      cards: [
        { label: '총 회원', value: '-' },
        { label: '총 농민', value: '-' },
        { label: '총 상품', value: '-' },
        { label: '총 주문', value: '-' },
      ],
    }
  },
}
</script>
