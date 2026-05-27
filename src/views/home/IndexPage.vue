<template lang="pug">
div
  section.bg-green-50.py-20
    .max-w-6xl.mx-auto.px-4.text-center
      h1.text-4xl.font-bold.text-green-800.mb-4 마을마켓에 오신 것을 환영합니다
      p.text-lg.text-gray-600.mb-8 강원도 평창 마을에서 직접 키운 신선한 농산물을 만나보세요
      router-link.inline-block.bg-green-700.text-white.px-6.py-3.rounded-lg(class="hover:bg-green-800" to="/shop") 상품 보러가기

  section.py-16
    .max-w-6xl.mx-auto.px-4
      h2.text-2xl.font-bold.text-center.mb-10 이런 점이 달라요
      .grid.grid-cols-1.gap-8(class="md:grid-cols-3")
        .text-center(v-for="item in features" :key="item.title")
          span.text-4xl.block.mb-3 {{ item.icon }}
          h3.font-bold.mb-2 {{ item.title }}
          p.text-sm.text-gray-600 {{ item.desc }}
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      features: [
        { icon: '🌿', title: '산지 직송', desc: '농민이 직접 수확해 당일 발송합니다' },
        { icon: '🤝', title: '농민과 직거래', desc: '중간 유통 없이 합리적인 가격으로' },
        { icon: '🏡', title: '마을 이야기', desc: '생산자의 얼굴과 이야기를 함께 전합니다' },
      ],
    }
  },
}
</script>