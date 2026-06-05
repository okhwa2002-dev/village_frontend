<template lang="pug">
div.max-w-4xl.mx-auto.px-4.py-12
  p.text-gray-500 농민 상세 정보가 표시됩니다. (id: {{ $route.params.id }})
</template>

<script>
export default {
  name: 'FarmerDetailPage',
}
</script>