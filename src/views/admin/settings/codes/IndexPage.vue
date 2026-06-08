<template lang="pug">
div.max-w-6xl.mx-auto.px-4.py-12
  h1.page-title 코드 관리

  div.alert-error.mb-6(v-if="error") {{ error }}

  .flex.gap-6.mt-6
    div.w-72.flex-shrink-0
      .flex.items-center.justify-between.mb-3
        h2.section-title 코드 그룹
        app-button(type="add" @click="openGroupForm(null)")
      div.card.p-0.overflow-hidden
        div.text-gray-400.text-sm.text-center.py-8(v-if="loading") 로딩 중...
        div.text-gray-400.text-sm.text-center.py-8(v-else-if="groups.length === 0") 그룹이 없습니다
        div(v-else)
          button.w-full.flex.items-center.justify-between.px-4.py-3.text-sm.border-b(
            class="last:border-0"
            v-for="group in groups"
            :key="group.id"
            :class="selectedGroup && selectedGroup.id === group.id ? 'bg-green-50 text-green-700' : 'hover:bg-gray-50'"
            @click="selectGroup(group)"
          )
            div.text-left.min-w-0
              div.font-medium.truncate {{ group.name }}
              div.text-xs.text-gray-400.font-mono(class="mt-0.5") {{ group.code }}
            div.flex.gap-2.ml-2.flex-shrink-0
              button.text-blue-500(class="hover:text-blue-700" @click.stop="openGroupForm(group)") 수정
              button.text-red-400(class="hover:text-red-600" @click.stop="handleDeleteGroup(group.id)") 삭제

    div.flex-1.min-w-0
      template(v-if="selectedGroup")
        .flex.items-center.justify-between.mb-3
          div
            h2.section-title {{ selectedGroup.name }}
            p.text-xs.text-gray-400.font-mono(class="mt-0.5") {{ selectedGroup.code }}
          app-button(type="add" label="코드 추가" @click="openCodeForm(null)")
        div.text-center.py-8.text-gray-400(v-if="codesLoading") 로딩 중...
        table-grid(
          v-else
          :data="codes"
          :columns="codeColumns"
          @row-click="openCodeForm"
        )

      div.flex.items-center.justify-center.h-64.text-gray-400(v-else)
        div.text-center
          span.i-lucide-mouse-pointer-click.text-4xl.mb-2.block
          p 좌측에서 코드 그룹을 선택하세요

  div.fixed.inset-0.z-50.flex.items-center.justify-center(v-if="groupFormVisible")
    div.absolute.inset-0.bg-black.bg-opacity-40(@click="closeGroupForm")
    div.relative.bg-white.rounded-xl.shadow-xl.w-full.max-w-md.p-6.mx-4
      h2.text-lg.font-bold.mb-5 {{ editingGroup ? '코드 그룹 수정' : '코드 그룹 추가' }}
      div.space-y-4
        div(v-if="!editingGroup")
          label.form-label 그룹 코드 *
          input.form-input.font-mono(v-model="groupForm.code" placeholder="예: PRODUCT_CATEGORY_CD")
        div
          label.form-label 그룹명 *
          input.form-input(v-model="groupForm.name" placeholder="예: 상품 카테고리")
        div
          label.form-label 설명
          input.form-input(v-model="groupForm.description" placeholder="선택 입력")
        div
          label.form-label 사용여부
          select.form-input(v-model="groupForm.useYn")
            option(value="Y") 사용
            option(value="N") 미사용
        div.form-error(v-if="groupFormError") {{ groupFormError }}
      .flex.justify-end.gap-3.mt-6
        app-button(type="cancel" :disabled="saving" @click="closeGroupForm")
        app-button(
          type="save"
          :label="editingGroup ? '수정' : '추가'"
          :loading="saving"
          loading-text="저장 중..."
          @click="handleGroupSubmit"
        )

  div.fixed.inset-0.z-50.flex.items-center.justify-center(v-if="codeFormVisible")
    div.absolute.inset-0.bg-black.bg-opacity-40(@click="closeCodeForm")
    div.relative.bg-white.rounded-xl.shadow-xl.w-full.max-w-md.p-6.mx-4
      h2.text-lg.font-bold.mb-5 {{ editingCode ? '코드 수정' : '코드 추가' }}
      div.space-y-4
        div(v-if="!editingCode")
          label.form-label 코드 *
          input.form-input.font-mono(v-model="codeForm.code" placeholder="예: VEGETABLE")
        div
          label.form-label 코드명 *
          input.form-input(v-model="codeForm.name" placeholder="예: 채소")
        div.grid.grid-cols-2.gap-4
          div
            label.form-label 순서
            input.form-input(v-model.number="codeForm.sortOrder" type="number" min="0")
          div
            label.form-label 사용여부
            select.form-input(v-model="codeForm.useYn")
              option(value="Y") 사용
              option(value="N") 미사용
        div
          label.form-label 부가값
          input.form-input(v-model="codeForm.extraValue" placeholder="선택 입력")
        div.form-error(v-if="codeFormError") {{ codeFormError }}
      .flex.justify-between.items-center.mt-6
        div
          app-button(
            v-if="editingCode"
            type="delete"
            :loading="deleting"
            loading-text="삭제 중..."
            @click="handleDeleteCode"
          )
        .flex.gap-3
          app-button(type="cancel" :disabled="saving" @click="closeCodeForm")
          app-button(
            type="save"
            :label="editingCode ? '수정' : '추가'"
            :loading="saving"
            loading-text="저장 중..."
            @click="handleCodeSubmit"
          )
</template>

<script>
import {
  deleteCode,
  deleteGroup,
  fetchCodes,
  fetchGroups,
  postCode,
  postGroup,
  putCode,
  putGroup,
} from '@/api/commonCodeApi'

import AppButton from '@/components/AppButton.vue'
import TableGrid from '@/components/TableGrid.vue'

export default {
  name: 'AdminSettingsCodesPage',
  components: { AppButton, TableGrid },
  async mounted() {
    this.loading = true
    try {
      this.groups = await fetchGroups()
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
  data() {
    return {
      groups: [],
      codes: [],
      loading: false,
      error: null,
      selectedGroup: null,
      codesLoading: false,
      groupFormVisible: false,
      editingGroup: null,
      groupForm: { code: '', name: '', description: '', useYn: 'Y' },
      groupFormError: null,
      codeFormVisible: false,
      editingCode: null,
      codeForm: { code: '', name: '', extraValue: '', sortOrder: 0, useYn: 'Y' },
      codeFormError: null,
      saving: false,
      deleting: false,
      codeColumns: [
        { title: '코드', field: 'code', width: 150, formatter: (cell) => `<span style="font-family:monospace;font-size:0.8125rem">${cell.getValue()}</span>` },
        { title: '코드명', field: 'name' },
        { title: '부가값', field: 'extraValue', headerSort: false, formatter: (cell) => cell.getValue() || '-' },
        { title: '순서', field: 'sortOrder', width: 70, hozAlign: 'center' },
        { title: '사용', field: 'useYn', width: 90, hozAlign: 'center', headerSort: false,
          formatter: (cell) => cell.getValue() === 'Y'
            ? '<span class="badge badge-green">사용</span>'
            : '<span class="badge badge-gray">미사용</span>' },
      ],
    }
  },
  methods: {
    async selectGroup(group) {
      this.selectedGroup = group
      this.codes = []
      this.codesLoading = true
      try {
        this.codes = await fetchCodes(group.id)
      } catch (e) {
        this.error = e.message
      } finally {
        this.codesLoading = false
      }
    },
    openGroupForm(group) {
      this.groupFormError = null
      if (group) {
        this.editingGroup = group
        this.groupForm = { code: group.code, name: group.name, description: group.description ?? '', useYn: group.useYn }
      } else {
        this.editingGroup = null
        this.groupForm = { code: '', name: '', description: '', useYn: 'Y' }
      }
      this.groupFormVisible = true
    },
    closeGroupForm() {
      this.groupFormVisible = false
    },
    async handleGroupSubmit() {
      if (!this.editingGroup && !this.groupForm.code.trim()) {
        this.groupFormError = '그룹 코드를 입력해주세요.'
        return
      }
      if (!this.groupForm.name.trim()) {
        this.groupFormError = '그룹명을 입력해주세요.'
        return
      }
      this.saving = true
      this.groupFormError = null
      try {
        if (this.editingGroup) {
          const updated = await putGroup(this.editingGroup.id, {
            name: this.groupForm.name,
            description: this.groupForm.description || null,
            useYn: this.groupForm.useYn,
          })
          const idx = this.groups.findIndex((g) => g.id === this.editingGroup.id)
          if (idx !== -1) this.groups.splice(idx, 1, updated)
          if (this.selectedGroup && this.selectedGroup.id === this.editingGroup.id) this.selectedGroup = updated
        } else {
          const created = await postGroup({
            code: this.groupForm.code,
            name: this.groupForm.name,
            description: this.groupForm.description || null,
            useYn: this.groupForm.useYn,
          })
          this.groups.push(created)
        }
        this.closeGroupForm()
      } catch (e) {
        this.groupFormError = e.message
      } finally {
        this.saving = false
      }
    },
    async handleDeleteGroup(id) {
      if (!window.confirm('코드 그룹을 삭제하시겠습니까? 하위 코드도 모두 삭제됩니다.')) return
      try {
        await deleteGroup(id)
        this.groups = this.groups.filter((g) => g.id !== id)
        if (this.selectedGroup && this.selectedGroup.id === id) {
          this.selectedGroup = null
          this.codes = []
        }
      } catch (e) {
        alert(e.message)
      }
    },
    openCodeForm(code) {
      this.codeFormError = null
      if (code) {
        this.editingCode = code
        this.codeForm = { code: code.code, name: code.name, extraValue: code.extraValue ?? '', sortOrder: code.sortOrder, useYn: code.useYn }
      } else {
        this.editingCode = null
        this.codeForm = { code: '', name: '', extraValue: '', sortOrder: this.codes.length, useYn: 'Y' }
      }
      this.codeFormVisible = true
    },
    closeCodeForm() {
      this.codeFormVisible = false
    },
    async handleCodeSubmit() {
      if (!this.editingCode && !this.codeForm.code.trim()) {
        this.codeFormError = '코드를 입력해주세요.'
        return
      }
      if (!this.codeForm.name.trim()) {
        this.codeFormError = '코드명을 입력해주세요.'
        return
      }
      this.saving = true
      this.codeFormError = null
      try {
        if (this.editingCode) {
          const updated = await putCode(this.editingCode.id, {
            name: this.codeForm.name,
            extraValue: this.codeForm.extraValue || null,
            sortOrder: this.codeForm.sortOrder,
            useYn: this.codeForm.useYn,
          })
          const idx = this.codes.findIndex((c) => c.id === this.editingCode.id)
          if (idx !== -1) this.codes.splice(idx, 1, updated)
        } else {
          const created = await postCode(this.selectedGroup.id, {
            code: this.codeForm.code,
            name: this.codeForm.name,
            extraValue: this.codeForm.extraValue || null,
            sortOrder: this.codeForm.sortOrder,
            useYn: this.codeForm.useYn,
          })
          this.codes.push(created)
        }
        this.closeCodeForm()
      } catch (e) {
        this.codeFormError = e.message
      } finally {
        this.saving = false
      }
    },
    async handleDeleteCode() {
      if (!window.confirm('코드를 삭제하시겠습니까?')) return
      this.deleting = true
      try {
        await deleteCode(this.editingCode.id)
        this.codes = this.codes.filter((c) => c.id !== this.editingCode.id)
        this.closeCodeForm()
      } catch (e) {
        alert(e.message)
      } finally {
        this.deleting = false
      }
    },
  },
}
</script>
