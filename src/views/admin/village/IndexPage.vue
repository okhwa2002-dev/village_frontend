<template lang="pug">
div.max-w-6xl.mx-auto.px-4.py-12
  h1.page-title 마을 관리

  div.alert-error.mb-6(v-if="error") {{ error }}

  .flex.items-center.justify-between.mb-2
    table-filter(:search="contentSearch" :filters="contentFilters" @change="onFilterChange")
    div.flex.gap-2.flex-shrink-0
      app-button(type="add" @click="openForm(null)")

  table-grid(
    ref="grid"
    :data="contents"
    :columns="contentColumns"
    @row-click="openForm"
  )

  div.fixed.inset-0.z-50.flex.items-center.justify-center(v-if="formVisible")
    div.absolute.inset-0.bg-black.bg-opacity-40(@click="closeForm")
    div.relative.bg-white.rounded-xl.shadow-xl.w-full.max-w-lg.p-6.mx-4
      h2.text-lg.font-bold.mb-5 {{ editing ? '콘텐츠 수정' : '콘텐츠 추가' }}
      div.space-y-4
        .grid.grid-cols-2.gap-4
          div
            label.form-label 섹션 *
            input.form-input.font-mono(v-model="form.section" placeholder="예: INTRO")
          div
            label.form-label 정렬순서
            input.form-input(v-model.number="form.sortOrder" type="number" min="0")
        div
          label.form-label 제목 *
          input.form-input(v-model="form.title" placeholder="예: 안덕마을에 오신 것을 환영합니다")
        div
          label.form-label 본문
          textarea.form-input(v-model="form.body" rows="5" placeholder="선택 입력")
        div
          label.form-label 이미지/파일
          file-upload(v-model="form.fileGroupId" ref-type="VILLAGE" multiple)
        div
          label.form-label 게시여부
          select.form-input(v-model="form.publishedYn")
            option(value="Y") 게시
            option(value="N") 미게시
        div.form-error(v-if="formError") {{ formError }}
      .flex.justify-between.items-center.mt-6
        div
          app-button(
            v-if="editing"
            type="delete"
            :loading="deleting"
            loading-text="삭제 중..."
            @click="handleDelete"
          )
        .flex.gap-3
          app-button(type="cancel" :disabled="saving" @click="closeForm")
          app-button(
            type="save"
            :label="editing ? '수정' : '추가'"
            :loading="saving"
            loading-text="저장 중..."
            @click="handleSubmit"
          )
</template>

<script>
import { deleteContent, fetchAdminContents, postContent, putContent } from '@/api/villageApi'

import AppButton from '@/components/AppButton.vue'
import FileUpload from '@/components/FileUpload.vue'
import TableFilter from '@/components/TableFilter.vue'
import TableGrid from '@/components/TableGrid.vue'

export default {
  name: 'AdminVillagePage',
  components: { AppButton, FileUpload, TableFilter, TableGrid },
  computed: {
    contentSearch() {
      return [
        { label: '제목', field: 'title' },
        { label: '섹션', field: 'section' },
      ]
    },
    contentFilters() {
      return [
        {
          field: 'publishedYn',
          label: '게시여부',
          options: [
            { label: '게시', value: 'Y' },
            { label: '미게시', value: 'N' },
          ],
        },
      ]
    },
    contentColumns() {
      return [
        {
          title: '섹션',
          field: 'section',
          width: 130,
          formatter: (cell) => `<span style="font-family:monospace;font-size:0.8125rem">${cell.getValue()}</span>`,
        },
        { title: '제목', field: 'title' },
        { title: '순서', field: 'sortOrder', width: 70, hozAlign: 'center' },
        {
          title: '게시',
          field: 'publishedYn',
          width: 90,
          hozAlign: 'center',
          headerSort: false,
          formatter: (cell) =>
            cell.getValue() === 'Y'
              ? '<span class="badge badge-green">게시</span>'
              : '<span class="badge badge-gray">미게시</span>',
        },
        {
          title: '수정일',
          field: 'updatedAt',
          width: 120,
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
      this.allContents = await fetchAdminContents()
      this.contents = [...this.allContents]
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
  data() {
    return {
      allContents: [],
      contents: [],
      loading: false,
      error: null,
      filterValues: {},
      formVisible: false,
      editing: null,
      form: { section: '', title: '', body: '', sortOrder: 0, publishedYn: 'Y', fileGroupId: null },
      formError: null,
      saving: false,
      deleting: false,
    }
  },
  methods: {
    onFilterChange(values) {
      this.filterValues = values
      const { searchText, publishedYn } = values
      let result = [...this.allContents]
      if (publishedYn?.length) result = result.filter((c) => publishedYn.includes(c.publishedYn))
      if (searchText) {
        const t = searchText.toLowerCase()
        result = result.filter(
          (c) =>
            (c.title || '').toLowerCase().includes(t) || (c.section || '').toLowerCase().includes(t),
        )
      }
      this.contents = result
    },
    openForm(content) {
      this.formError = null
      if (content) {
        this.editing = content
        this.form = {
          section: content.section,
          title: content.title,
          body: content.body || '',
          sortOrder: content.sortOrder,
          publishedYn: content.publishedYn,
          fileGroupId: content.fileGroupId || null,
        }
      } else {
        this.editing = null
        this.form = {
          section: '',
          title: '',
          body: '',
          sortOrder: this.allContents.length,
          publishedYn: 'Y',
          fileGroupId: null,
        }
      }
      this.formVisible = true
    },
    closeForm() {
      this.formVisible = false
    },
    async handleSubmit() {
      if (!this.form.section.trim()) {
        this.formError = '섹션을 입력해주세요.'
        return
      }
      if (!this.form.title.trim()) {
        this.formError = '제목을 입력해주세요.'
        return
      }
      this.saving = true
      this.formError = null
      try {
        const payload = {
          section: this.form.section,
          title: this.form.title,
          body: this.form.body || null,
          sortOrder: this.form.sortOrder,
          publishedYn: this.form.publishedYn,
          fileGroupId: this.form.fileGroupId || null,
        }
        if (this.editing) {
          const updated = await putContent(this.editing.id, payload)
          const idx = this.allContents.findIndex((c) => c.id === this.editing.id)
          if (idx !== -1) this.allContents.splice(idx, 1, updated)
        } else {
          const created = await postContent(payload)
          this.allContents.push(created)
        }
        this.onFilterChange(this.filterValues)
        this.closeForm()
      } catch (e) {
        this.formError = e.message
      } finally {
        this.saving = false
      }
    },
    async handleDelete() {
      if (!window.confirm('콘텐츠를 삭제하시겠습니까?')) return
      this.deleting = true
      try {
        await deleteContent(this.editing.id)
        this.allContents = this.allContents.filter((c) => c.id !== this.editing.id)
        this.onFilterChange(this.filterValues)
        this.closeForm()
      } catch (e) {
        alert(e.message)
      } finally {
        this.deleting = false
      }
    },
  },
}
</script>
