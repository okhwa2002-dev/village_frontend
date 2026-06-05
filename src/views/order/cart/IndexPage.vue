<template lang="pug">
div.max-w-4xl.mx-auto.px-4.py-12
  h1.text-3xl.font-bold.mb-8 장바구니
  div(v-if="cartStore.items.length === 0")
    p.text-gray-500.text-center.py-16 장바구니가 비어 있습니다.
    router-link.block.text-center.text-green-700(class="hover:underline" to="/shop") 상품 보러가기
  div(v-else)
    div.divide-y.border.rounded-lg.mb-6
      div.flex.items-center.justify-between.px-4.py-3(v-for="item in cartStore.items" :key="item.id")
        span.text-sm {{ item.name }}
        .flex.items-center.gap-4
          span.text-sm.text-gray-500 {{ item.quantity }}개
          span.font-bold {{ (item.price * item.quantity).toLocaleString() }}원
          button.text-xs.text-red-400(class="hover:text-red-600" @click="cartStore.removeItem(item.id)") 삭제
    .text-right.mb-4
      span.text-lg.font-bold 합계: {{ cartStore.totalPrice.toLocaleString() }}원
    .flex.justify-end
      router-link.bg-green-700.text-white.px-6.py-3.rounded-lg(class="hover:bg-green-800" to="/order") 주문하기
</template>

<script>
import { mapStores } from 'pinia'

import { useCartStore } from '@/stores/cart'

export default {
  name: 'CartPage',
  computed: {
    ...mapStores(useCartStore),
  },
}
</script>