<template lang="pug">
div.max-w-6xl.mx-auto.px-4.py-12
  h1.page-title 주문 관리

  div.alert-error.mb-6(v-if="error") {{ error }}

  .flex.items-center.justify-between.mb-2
    table-filter(:search="orderSearch" :filters="orderFilterConfig" @change="onFilterChange")

  table-grid(ref="grid" :data="orders" :columns="orderColumns")

  div.fixed.inset-0.z-50.flex.items-center.justify-center(v-if="changeModal.visible")
    div.absolute.inset-0.bg-black.bg-opacity-40(@click="closeChangeModal")
    div.relative.bg-white.rounded-xl.shadow-xl.w-full.max-w-sm.p-6.mx-4
      h2.text-lg.font-bold.mb-4 주문 상태 변경
      div.text-sm.text-gray-500.mb-4 주문번호: {{ changeModal.order && changeModal.order.orderNumber }}
      div
        label.form-label 변경할 상태
        select.form-input(v-model="changeModal.newStatus")
          option(value="PENDING") 주문접수
          option(value="CONFIRMED") 주문확정
          option(value="SHIPPED") 배송중
          option(value="DELIVERED") 배송완료
          option(value="CANCELLED") 취소
      .flex.justify-end.gap-3.mt-6
        app-button(type="cancel" :disabled="changeModal.saving" @click="closeChangeModal")
        app-button(
          type="save"
          label="변경"
          :loading="changeModal.saving"
          loading-text="변경 중..."
          @click="submitStatusChange"
        )
</template>

<script>
import { fetchAdminOrders, updateOrderStatus } from '@/api/orderApi'

import AppButton from '@/components/AppButton.vue'
import TableFilter from '@/components/TableFilter.vue'
import TableGrid from '@/components/TableGrid.vue'

const STATUS_MAP = {
  PENDING: { label: '주문접수', badge: 'yellow' },
  CONFIRMED: { label: '주문확정', badge: 'green' },
  SHIPPED: { label: '배송중', badge: 'blue' },
  DELIVERED: { label: '배송완료', badge: 'gray' },
  CANCELLED: { label: '취소', badge: 'red' },
}

export default {
  name: 'AdminOrdersPage',
  components: { AppButton, TableFilter, TableGrid },
  computed: {
    orderSearch() {
      return [
        { label: '주문번호', field: 'orderNumber' },
        { label: '고객명', field: 'consumerName' },
        { label: '연락처', field: 'consumerPhone' },
      ]
    },
    orderFilterConfig() {
      return [
        {
          label: '주문상태',
          field: 'status',
          options: Object.entries(STATUS_MAP).map(([value, { label }]) => ({ label, value })),
        },
      ]
    },
    orderColumns() {
      return [
        {
          title: '주문번호',
          field: 'orderNumber',
          width: 150,
          formatter: (cell) =>
            `<span style="font-family:monospace;font-size:0.8rem">${cell.getValue()}</span>`,
        },
        { title: '고객명', field: 'consumerName', width: 100 },
        { title: '연락처', field: 'consumerPhone', width: 130 },
        { title: '배송주소', field: 'address' },
        {
          title: '주문금액',
          field: 'totalPrice',
          width: 110,
          hozAlign: 'right',
          formatter: (cell) => (cell.getValue() ?? 0).toLocaleString() + '원',
        },
        {
          title: '상태',
          field: 'status',
          width: 100,
          hozAlign: 'center',
          headerSort: false,
          formatter: (cell) => {
            const s = STATUS_MAP[cell.getValue()] ?? { label: cell.getValue(), badge: 'gray' }
            return `<span class="badge badge-${s.badge}">${s.label}</span>`
          },
        },
        {
          title: '주문일',
          field: 'createdAt',
          width: 110,
          hozAlign: 'center',
          formatter: (cell) => {
            const v = cell.getValue()
            return v ? new Date(v).toLocaleDateString('ko-KR') : '-'
          },
        },
        {
          title: '',
          field: '_actions',
          width: 90,
          hozAlign: 'right',
          headerSort: false,
          cellClick: (e, cell) => {
            const btn = e.target.closest('[data-action]')
            if (!btn) return
            this.openChangeModal(cell.getRow().getData())
          },
          formatter: () =>
            `<button class="tg-btn tg-btn--default" data-action="status">상태변경</button>`,
        },
      ]
    },
  },
  async mounted() {
    this.loading = true
    try {
      this.allOrders = await fetchAdminOrders()
      this.orders = [...this.allOrders]
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
  data() {
    return {
      allOrders: [],
      orders: [],
      loading: false,
      error: null,
      filterValues: {},
      changeModal: { visible: false, order: null, newStatus: '', saving: false },
    }
  },
  methods: {
    onFilterChange(values) {
      this.filterValues = values
      const { searchText, status } = values
      let result = [...this.allOrders]
      if (status?.length) result = result.filter((o) => status.includes(o.status))
      if (searchText) {
        const t = searchText.toLowerCase()
        result = result.filter(
          (o) =>
            (o.orderNumber || '').toLowerCase().includes(t) ||
            (o.consumerName || '').toLowerCase().includes(t) ||
            (o.consumerPhone || '').toLowerCase().includes(t),
        )
      }
      this.orders = result
    },
    openChangeModal(order) {
      this.changeModal = { visible: true, order, newStatus: order.status, saving: false }
    },
    closeChangeModal() {
      this.changeModal.visible = false
    },
    async submitStatusChange() {
      this.changeModal.saving = true
      try {
        await updateOrderStatus(this.changeModal.order.id, this.changeModal.newStatus)
        const idx = this.allOrders.findIndex((o) => o.id === this.changeModal.order.id)
        if (idx !== -1) this.allOrders[idx].status = this.changeModal.newStatus
        this.onFilterChange(this.filterValues)
        this.closeChangeModal()
      } catch (e) {
        alert(e.message)
      } finally {
        this.changeModal.saving = false
      }
    },
  },
}
</script>
