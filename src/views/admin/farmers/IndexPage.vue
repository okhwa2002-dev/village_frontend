<template lang="pug">
div.max-w-6xl.mx-auto.px-4.py-12
  h1.page-title {{ pageTitle }}

  div.alert-error.mb-6(v-if="error") {{ error }}

  .flex.items-center.justify-between.mb-2
    table-filter(:search="farmerSearch" :filters="farmerFilters" @change="onFilterChange")
    div.flex.gap-2.flex-shrink-0
      app-button(type="edit" :disabled="!selectedFarmer" @click="openEditModal")
      app-button(type="download" label="다운로드" @click="exportExcel")

  table-grid(
    ref="grid"
    :columns="farmerColumns"
    :fetch-fn="loadPage"
    @row-click="onRowClick"
  )

  div.fixed.inset-0.z-50.flex.items-center.justify-center(v-if="editModal.visible")
    div.absolute.inset-0.bg-black.bg-opacity-40(@click="closeEditModal")
    div.relative.bg-white.rounded-xl.shadow-xl.w-full.max-w-md.p-6.mx-4
      h2.text-lg.font-bold.mb-5 농민 정보
      div.space-y-3
        div.flex
          span.w-24.text-sm.text-gray-500.flex-shrink-0 이름
          span.text-sm {{ editModal.farmer && editModal.farmer.name }}
        div.flex
          span.w-24.text-sm.text-gray-500.flex-shrink-0 이메일
          span.text-sm {{ editModal.farmer && editModal.farmer.email }}
        div.flex
          span.w-24.text-sm.text-gray-500.flex-shrink-0 소개
          span.text-sm {{ (editModal.farmer && editModal.farmer.bio) || '-' }}
        div.flex.items-center
          span.w-24.text-sm.text-gray-500.flex-shrink-0 상태
          span.text-sm(v-if="editModal.farmer")
            span.badge(
              :class="statusBadgeClass(editModal.farmer.status)"
            ) {{ statusLabel(editModal.farmer.status) }}
      .flex.justify-between.mt-6
        div.flex.gap-2
          app-button(
            v-if="editModal.farmer && editModal.farmer.status !== 'APPROVED'"
            type="approve"
            :disabled="editModal.saving"
            @click="modalAction('approve')"
          )
          app-button(
            v-if="editModal.farmer && editModal.farmer.status !== 'REJECTED'"
            type="reject"
            :disabled="editModal.saving"
            @click="modalAction('reject')"
          )
        app-button(type="close" @click="closeEditModal")
</template>

<script>
import { fetchCodesByGroupCode } from '@/api/commonCodeApi'
import { approveFarmer, exportFarmersExcel, fetchAdminFarmers, rejectFarmer } from '@/api/farmerApi'

import AppButton from '@/components/AppButton.vue'
import TableFilter from '@/components/TableFilter.vue'
import TableGrid from '@/components/TableGrid.vue'
import { downloadBlob, filenameFromResponse } from '@/utils/download'

export default {
  name: 'AdminFarmersPage',
  components: { AppButton, TableFilter, TableGrid },
  computed: {
    farmerSearch() {
      return [
        { label: '이름', field: 'name' },
        { label: '이메일', field: 'email' },
      ]
    },
    farmerFilters() {
      return [
        {
          field: 'status',
          label: '상태',
          options: this.statusCodes
            .filter((c) => c.useYn === 'Y')
            .map((c) => ({ label: c.name, value: c.code })),
        },
      ]
    },
    farmerColumns() {
      return [
        { title: '이름', field: 'name', width: 120 },
        { title: '이메일', field: 'email', width: 200 },
        {
          title: '소개',
          field: 'bio',
          formatter: (cell) => cell.getValue() || '-',
        },
        {
          title: '상태',
          field: 'status',
          width: 100,
          hozAlign: 'center',
          headerSort: false,
          formatter: (cell) => {
            const code = cell.getValue()
            const found = this.statusCodes.find((c) => c.code === code)
            if (!found) return code || '-'
            const color = found.extraValue || 'gray'
            return `<span class="badge badge-${color}">${found.name}</span>`
          },
        },
        {
          title: '등록일',
          field: 'createdAt',
          width: 120,
          hozAlign: 'center',
          formatter: (cell) => {
            const v = cell.getValue()
            return v ? new Date(v).toLocaleDateString('ko-KR') : '-'
          },
        },
        {
          title: '',
          field: '_actions',
          width: 130,
          hozAlign: 'right',
          headerSort: false,
          cellClick: (e, cell) => {
            const btn = e.target.closest('[data-action]')
            if (!btn) return
            this.handleAction(btn.dataset.action, cell.getRow().getData())
          },
          formatter: (cell) => {
            const status = cell.getRow().getData().status
            const approve = `<button class="tg-btn tg-btn--edit" data-action="approve">승인</button>`
            const reject = `<button class="tg-btn tg-btn--delete" data-action="reject">거절</button>`
            if (status === 'APPROVED') return reject
            if (status === 'REJECTED') return approve
            return approve + reject
          },
        },
      ]
    },
  },
  async mounted() {
    try {
      this.statusCodes = await fetchCodesByGroupCode('USER_STATUS_CD')
    } catch (e) {
      this.error = e.message
    }
  },
  data() {
    return {
      pageTitle: '농민 관리',
      statusCodes: [],
      error: null,
      filterValues: {},
      selectedFarmer: null,
      editModal: { visible: false, farmer: null, saving: false },
    }
  },
  methods: {
    statusLabel(code) {
      const found = this.statusCodes.find((c) => c.code === code)
      return found ? found.name : code || '-'
    },
    statusBadgeClass(code) {
      const found = this.statusCodes.find((c) => c.code === code)
      return `badge-${found?.extraValue || 'gray'}`
    },
    onRowClick(row) {
      this.selectedFarmer = row
    },
    openEditModal() {
      this.editModal = { visible: true, farmer: { ...this.selectedFarmer }, saving: false }
    },
    closeEditModal() {
      this.editModal.visible = false
    },
    async exportExcel() {
      try {
        const res = await exportFarmersExcel(this.filterValues)
        const filename = filenameFromResponse(res, `${this.pageTitle}.xlsx`)
        downloadBlob(res.data, filename)
      } catch (e) {
        alert(e.message)
      }
    },
    onFilterChange(values) {
      this.filterValues = values
      this.$refs.grid.refresh()
    },
    async loadPage(page, limit) {
      return fetchAdminFarmers(page, limit, this.filterValues)
    },
    async handleAction(action, row) {
      const label = action === 'approve' ? '승인' : '거절'
      if (!window.confirm(`${row.name} 농민을 ${label}하시겠습니까?`)) return
      try {
        if (action === 'approve') await approveFarmer(row.id)
        else await rejectFarmer(row.id)
        this.$refs.grid.refresh()
      } catch (e) {
        alert(e.message)
      }
    },
    async modalAction(action) {
      this.editModal.saving = true
      try {
        if (action === 'approve') await approveFarmer(this.editModal.farmer.id)
        else await rejectFarmer(this.editModal.farmer.id)
        this.closeEditModal()
        this.$refs.grid.refresh()
      } catch (e) {
        alert(e.message)
      } finally {
        this.editModal.saving = false
      }
    },
  },
}
</script>
