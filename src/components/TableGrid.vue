<template lang="pug">
div.tg-wrapper(:class="{ 'has-footer': totalPages >= 1 }")
  div(ref="tableRef")
  table-footer(
    v-if="totalPages >= 1"
    :page="currentPage"
    :page-max="totalPages"
    :total="total"
    @page-change="goToPage"
  )
</template>

<script>
import { TabulatorFull as Tabulator } from 'tabulator-tables'

import TableFooter from './TableFooter.vue'

import 'tabulator-tables/dist/css/tabulator_simple.min.css'

export default {
  name: 'TableGrid',
  components: { TableFooter },
  props: {
    data: { type: Array, default: () => [] },
    columns: { type: Array, required: true },
    actions: { type: Array, default: () => [] },
    options: { type: Object, default: () => ({}) },
    fetchFn: { type: Function, default: null },
    pageSize: { type: Number, default: 20 },
  },
  watch: {
    data(newData) {
      if (!this.fetchFn) {
        this.table?.setData(newData ?? [])
      }
    },
  },
  emits: ['action', 'row-click'],
  mounted() {
    const base = {
      columns: this._buildColumns(),
      layout: 'fitColumns',
      locale: true,
      langs: {
        default: {
          pagination: { first: '처음', last: '마지막', prev: '이전', next: '다음' },
          data: { loading: '로딩 중...', error: '오류가 발생했습니다' },
        },
      },
    }

    if (this.fetchFn) {
      this.table = new Tabulator(this.$refs.tableRef, {
        ...base,
        ajaxURL: '/',
        ajaxRequestFunc: (_url, _config, params) => {
          const page = params.page ?? 1
          const size = params.size ?? this.pageSize
          return this.fetchFn(page, size).then(({ items, total }) => {
            const lastPage = Math.ceil(total / size) || 1
            this.currentPage = page
            this.totalPages = lastPage
            this.total = total
            return { last_page: lastPage, data: items }
          })
        },
        pagination: true,
        paginationMode: 'remote',
        paginationSize: this.pageSize,
        ...this.options,
      })
    } else {
      this.table = new Tabulator(this.$refs.tableRef, {
        ...base,
        data: this.data,
        pagination: true,
        paginationMode: 'local',
        paginationSize: this.pageSize,
        ...this.options,
      })

      this.table.on('rowClick', (_e, row) => {
      this.$emit('row-click', row.getData())
    })

    this.table.on('pageLoaded', (page) => {
        this.currentPage = page
        this.totalPages = this.table.getPageMax() ?? 1
      })
      this.table.on('dataLoaded', () => {
        this.totalPages = this.table.getPageMax() ?? 1
        this.total = this.table.getDataCount()
      })
    }
  },
  beforeUnmount() {
    this.table?.destroy()
  },
  data() {
    return {
      currentPage: 1,
      totalPages: 0,
      total: null,
    }
  },
  methods: {
    _buildColumns() {
      const cols = [...this.columns]
      if (this.actions.length > 0) {
        cols.push({
          title: '',
          field: '_actions',
          hozAlign: 'right',
          headerSort: false,
          width: this.actions.length * 64,
          cellClick: (e, cell) => {
            const btn = e.target.closest('[data-action]')
            if (!btn) return
            this.$emit('action', { event: btn.dataset.action, row: cell.getRow().getData() })
          },
          formatter: () =>
            this.actions
              .map((a) => `<button class="tg-btn tg-btn--${a.type ?? 'default'}" data-action="${a.event}">${a.label}</button>`)
              .join(''),
        })
      }
      return cols
    },
    goToPage(page) {
      this.table?.setPage(page)
    },
    setData(data) {
      this.table?.setData(data)
    },
    applyFilter(conditions) {
      this.table?.setFilter(conditions)
    },
    getData() {
      return this.table?.getData() ?? []
    },
    refresh() {
      this.table?.setData()
    },
    download(filename = 'data.csv', format = 'csv') {
      this.table?.download(format, filename, {}, 'active')
    },
  },
}
</script>

<style>
.tg-wrapper .tabulator {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  font-family: 'Noto Sans KR', sans-serif;
  background: var(--color-bg);
}
.tg-wrapper.has-footer .tabulator {
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  border-bottom: none;
}
.tg-wrapper .tabulator .tabulator-header {
  background-color: var(--color-bg-subtle);
  border-bottom: 1px solid var(--color-border);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
}
.tg-wrapper .tabulator .tabulator-header .tabulator-col {
  background-color: var(--color-bg-subtle);
  border-right: none;
  padding: 10px 16px;
  color: var(--color-text-muted);
  font-weight: 500;
  text-align: center;
}
.tg-wrapper .tabulator .tabulator-header .tabulator-col .tabulator-col-content {
  padding: 0;
}
.tg-wrapper .tabulator .tabulator-tableholder .tabulator-table .tabulator-row {
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text);
}
.tg-wrapper .tabulator .tabulator-tableholder .tabulator-table .tabulator-row:last-child {
  border-bottom: none;
}
.tg-wrapper .tabulator .tabulator-tableholder .tabulator-table .tabulator-row:hover {
  background-color: var(--color-bg-subtle);
}
.tg-wrapper .tabulator .tabulator-tableholder .tabulator-table .tabulator-row .tabulator-cell {
  border-right: none;
  padding: 10px 16px;
}
.tg-wrapper .tabulator .tabulator-footer {
  display: none;
}
.tg-btn {
  background: none;
  border: none;
  padding: 0;
  margin-left: 12px;
  font-size: 0.8125rem;
  cursor: pointer;
  font-family: 'Noto Sans KR', sans-serif;
}
.tg-btn--edit { color: #2563eb; }
.tg-btn--edit:hover { color: #1d4ed8; }
.tg-btn--delete { color: #ef4444; }
.tg-btn--delete:hover { color: #dc2626; }
.tg-btn--default { color: var(--color-text-muted); }
.tg-btn--default:hover { color: var(--color-text); }
</style>
