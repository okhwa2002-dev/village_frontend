<template lang="pug">
div.max-w-6xl.mx-auto.px-4.py-12
  h1.page-title 상품 관리

  div.alert-error.mb-6(v-if="error") {{ error }}

  .flex.items-center.justify-between.mb-2
    table-filter(:search="productSearch" :filters="productFilterConfig" @change="onFilterChange")

  table-grid(ref="grid" :data="products" :columns="productColumns")
</template>

<script>
import { fetchProducts } from '@/api/productApi'

import TableFilter from '@/components/TableFilter.vue'
import TableGrid from '@/components/TableGrid.vue'

const STATUS_MAP = {
  ACTIVE: { label: '판매중', badge: 'green' },
  HIDDEN: { label: '숨김', badge: 'gray' },
  SOLDOUT: { label: '품절', badge: 'yellow' },
}

export default {
  name: 'AdminProductsPage',
  components: { TableFilter, TableGrid },
  computed: {
    productSearch() {
      return [
        { label: '상품명', field: 'name' },
        { label: '농민', field: 'farmerName' },
      ]
    },
    productFilterConfig() {
      return [
        {
          label: '상태',
          field: 'status',
          options: Object.entries(STATUS_MAP).map(([value, { label }]) => ({ label, value })),
        },
      ]
    },
    productColumns() {
      return [
        { title: '상품명', field: 'name' },
        { title: '농민', field: 'farmerName', width: 110 },
        { title: '카테고리', field: 'category', width: 110 },
        {
          title: '가격',
          field: 'price',
          width: 100,
          hozAlign: 'right',
          formatter: (cell) => (cell.getValue() ?? 0).toLocaleString() + '원',
        },
        { title: '재고', field: 'stock', width: 70, hozAlign: 'center' },
        {
          title: '상태',
          field: 'status',
          width: 90,
          hozAlign: 'center',
          headerSort: false,
          formatter: (cell) => {
            const s = STATUS_MAP[cell.getValue()] ?? { label: cell.getValue(), badge: 'gray' }
            return `<span class="badge badge-${s.badge}">${s.label}</span>`
          },
        },
        {
          title: '등록일',
          field: 'createdAt',
          width: 110,
          hozAlign: 'center',
          formatter: (cell) => {
            const v = cell.getValue()
            return v ? new Date(v).toLocaleDateString('ko-KR') : '-'
          },
        },
      ]
    },
  },
  async mounted() {
    this.loading = true
    try {
      this.allProducts = await fetchProducts()
      this.products = [...this.allProducts]
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
  data() {
    return {
      allProducts: [],
      products: [],
      loading: false,
      error: null,
    }
  },
  methods: {
    onFilterChange(values) {
      const { searchText, status } = values
      let result = [...this.allProducts]
      if (status?.length) result = result.filter((p) => status.includes(p.status))
      if (searchText) {
        const t = searchText.toLowerCase()
        result = result.filter(
          (p) =>
            (p.name || '').toLowerCase().includes(t) ||
            (p.farmerName || '').toLowerCase().includes(t),
        )
      }
      this.products = result
    },
  },
}
</script>