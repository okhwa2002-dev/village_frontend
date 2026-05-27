<template lang="pug">
div.max-w-2xl.mx-auto.px-4.py-16.text-center
  span.i-lucide-check-circle.text-6xl.text-green-600.block.mb-6
  h1.text-3xl.font-bold.mb-4 주문이 완료되었습니다
  p.text-gray-600.mb-8 주문 내역은 마이페이지에서 확인하실 수 있습니다.
  router-link.inline-block.bg-green-700.text-white.px-6.py-3.rounded-lg(class="hover:bg-green-800" to="/my/orders") 주문 내역 보기
</template>

<script>
export default {
  name: 'OrderCompletePage',
}
</script>