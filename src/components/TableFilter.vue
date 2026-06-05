<template lang="pug">
div.tg-search-bar
  div.tg-filter-wrap(v-if="filters.length" ref="filterWrap")
    button.tg-filter-btn(:class="{ 'is-active': activeCount > 0 }" @click="togglePanel")
      span.i-lucide-filter
      | 필터
      span.tg-filter-count(v-if="activeCount > 0") {{ activeCount }}
      span.i-lucide-chevron-down
    div.tg-filter-dropdown(v-if="panelOpen")
      div.tg-dropdown-header
        span 필터
        button.tg-reset-btn(@click="resetFilters") 초기화
      div.tg-dropdown-body
        div.tg-filter-group(v-for="f in filters" :key="f.field")
          span.tg-group-label {{ f.label }}
          label.tg-checkbox-item(v-for="opt in f.options" :key="opt.value")
            input(type="checkbox" :value="opt.value" v-model="pendingValues[f.field]")
            | {{ opt.label }}
      div.tg-dropdown-footer
        button.tg-apply-btn(@click="applyFilters") 적용

  div.tg-search-wrap(v-if="search.length")
    span.i-lucide-search.tg-search-icon
    input.tg-search-input(
      v-model="searchText"
      :placeholder="searchPlaceholder"
      @input="onTextInput"
    )
</template>

<script>
export default {
  name: 'TableFilter',
  props: {
    search: { type: Array, default: () => [] },
    filters: { type: Array, default: () => [] },
  },
  computed: {
    searchPlaceholder() {
      return this.search.map((s) => s.label).join(', ') + ' 검색'
    },
    activeCount() {
      return Object.values(this.filterValues).reduce((sum, v) => sum + (Array.isArray(v) ? v.length : 0), 0)
    },
  },
  emits: ['change'],
  created() {
    const empty = () => Object.fromEntries(this.filters.map((f) => [f.field, []]))
    this.filterValues = empty()
    this.pendingValues = empty()
  },
  mounted() {
    document.addEventListener('click', this.onDocumentClick)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.onDocumentClick)
    if (this.searchTimer) clearTimeout(this.searchTimer)
  },
  data() {
    return {
      panelOpen: false,
      searchText: '',
      filterValues: {},
      pendingValues: {},
      searchTimer: null,
    }
  },
  methods: {
    togglePanel() {
      this.panelOpen = !this.panelOpen
      if (this.panelOpen) {
        this.pendingValues = Object.fromEntries(
          Object.entries(this.filterValues).map(([k, v]) => [k, [...v]]),
        )
      }
    },
    onDocumentClick(e) {
      if (this.$refs.filterWrap && !this.$refs.filterWrap.contains(e.target)) {
        this.panelOpen = false
      }
    },
    applyFilters() {
      this.filterValues = Object.fromEntries(
        Object.entries(this.pendingValues).map(([k, v]) => [k, [...v]]),
      )
      this.panelOpen = false
      this.emitChange()
    },
    resetFilters() {
      const empty = Object.fromEntries(this.filters.map((f) => [f.field, []]))
      this.pendingValues = empty
      this.filterValues = empty
      this.panelOpen = false
      this.emitChange()
    },
    onTextInput() {
      if (this.searchTimer) clearTimeout(this.searchTimer)
      this.searchTimer = setTimeout(() => this.emitChange(), 300)
    },
    emitChange() {
      this.$emit('change', {
        searchText: this.searchText,
        ...this.filterValues,
      })
    },
  },
}
</script>

<style>
.tg-search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tg-filter-wrap {
  position: relative;
}
.tg-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 36px;
  padding: 0 14px;
  font-size: 0.875rem;
  font-family: 'Noto Sans KR', sans-serif;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-text);
  cursor: pointer;
}
.tg-filter-btn:hover {
  background: var(--color-bg-subtle);
}
.tg-filter-btn.is-active {
  border-color: var(--color-primary);
  color: var(--color-primary-dark);
  background: var(--color-primary-light);
}
.tg-filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  font-size: 0.6875rem;
  font-weight: 600;
}
.tg-filter-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 200;
  width: 220px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}
.tg-dropdown-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px 8px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border);
}
.tg-reset-btn {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  background: none;
  border: none;
  cursor: pointer;
  font-family: 'Noto Sans KR', sans-serif;
  padding: 0;
}
.tg-reset-btn:hover {
  color: var(--color-primary-dark);
}
.tg-dropdown-body {
  padding: 8px 0;
  max-height: 360px;
  overflow-y: auto;
}
.tg-filter-group {
  padding: 8px 16px;
  border-bottom: 1px solid var(--color-border);
}
.tg-filter-group:last-child {
  border-bottom: none;
}
.tg-group-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-text-muted);
  margin-bottom: 6px;
}
.tg-checkbox-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 0.875rem;
  color: var(--color-text);
  cursor: pointer;
}
.tg-checkbox-item input[type='checkbox'] {
  width: 15px;
  height: 15px;
  cursor: pointer;
  accent-color: var(--color-primary);
  flex-shrink: 0;
}
.tg-dropdown-footer {
  padding: 10px 16px;
  border-top: 1px solid var(--color-border);
}
.tg-apply-btn {
  width: 100%;
  height: 36px;
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  font-family: 'Noto Sans KR', sans-serif;
  cursor: pointer;
  font-weight: 500;
}
.tg-apply-btn:hover {
  background: var(--color-primary-dark);
}
.tg-search-wrap {
  position: relative;
  flex: 1;
  max-width: 360px;
}
.tg-search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  font-size: 0.9rem;
  pointer-events: none;
}
.tg-search-input {
  width: 100%;
  height: 36px;
  padding: 0 12px 0 32px;
  font-size: 0.875rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-text);
  font-family: 'Noto Sans KR', sans-serif;
  outline: none;
  box-sizing: border-box;
}
.tg-search-input:focus {
  border-color: var(--color-primary);
}
</style>