<template lang="pug">
div.flex.min-h-screen
  aside.w-56.bg-gray-800.text-white.flex-shrink-0
    div.p-4.text-lg.font-bold.border-b.border-gray-700 관리자
    nav.p-2
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin") 대시보드
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin/farmers") 농민 관리
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin/products") 상품 관리
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin/orders") 주문 관리
      router-link.block.px-3.py-2.rounded.text-sm.text-gray-300(class="hover:bg-gray-700" to="/admin/village") 마을 관리
  main.flex-1.p-8
    slot
</template>

<script>
export default {
  name: 'AdminLayout',
}
</script>
