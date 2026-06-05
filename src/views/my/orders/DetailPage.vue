<template lang="pug">
div.max-w-4xl.mx-auto.px-4.py-12
  h1.text-3xl.font-bold.mb-8 주문 상세
  p.text-gray-500 주문 상세 정보가 표시됩니다. (id: {{ $route.params.id }})
</template>

<script>
export default {
  name: 'MyOrderDetailPage',
}
</script>
