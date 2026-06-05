<template lang="pug">
div.tg-footer
  div.tg-footer-spacer
  div.tg-page-controls
    button.tg-page-btn(@click="$emit('page-change', 1)" :disabled="page <= 1" title="처음")
      span.i-lucide-chevrons-left
    button.tg-page-btn(@click="$emit('page-change', page - 1)" :disabled="page <= 1" title="이전")
      span.i-lucide-chevron-left
    span.tg-page-info {{ page }} / {{ pageMax }}
    button.tg-page-btn(@click="$emit('page-change', page + 1)" :disabled="page >= pageMax" title="다음")
      span.i-lucide-chevron-right
    button.tg-page-btn(@click="$emit('page-change', pageMax)" :disabled="page >= pageMax" title="마지막")
      span.i-lucide-chevrons-right
  div.tg-footer-total(v-if="total != null") 총 {{ total.toLocaleString() }}건
</template>

<script>
export default {
  name: 'TableFooter',
  props: {
    page: { type: Number, default: 1 },
    pageMax: { type: Number, default: 1 },
    total: { type: Number, default: null },
  },
  emits: ['page-change'],
}
</script>

<style>
.tg-footer {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  border: 1px solid var(--color-border);
  border-top: none;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  background-color: var(--color-bg-subtle);
}
.tg-footer-spacer {
  flex: 1;
}
.tg-page-controls {
  display: flex;
  align-items: center;
  gap: 4px;
}
.tg-footer-total {
  flex: 1;
  text-align: right;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}
.tg-page-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-text);
  cursor: pointer;
  font-size: 0.9rem;
}
.tg-page-btn:hover:not(:disabled) {
  background-color: var(--color-primary-light);
  border-color: var(--color-primary);
  color: var(--color-primary-dark);
}
.tg-page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.tg-page-info {
  padding: 0 12px;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  min-width: 56px;
  text-align: center;
}
</style>
