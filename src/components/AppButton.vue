<template lang="pug">
button.btn(:class="classes" :disabled="disabled || loading" @click="$emit('click', $event)")
  span(v-if="preset.icon" :class="`i-lucide-${preset.icon}`")
  span
    slot {{ loading ? loadingText : displayLabel }}
</template>

<script>
import { BUTTON_PRESETS } from '@/constants/buttonPresets'

const VARIANT_CLASS = {
  primary: 'btn-primary',
  ghost: 'btn-ghost',
  outline: 'btn-outline',
}

export default {
  name: 'AppButton',
  props: {
    type: { type: String, required: true },
    label: { type: String, default: null },
    variant: { type: String, default: null },
    loading: { type: Boolean, default: false },
    loadingText: { type: String, default: '처리 중...' },
    disabled: { type: Boolean, default: false },
  },
  computed: {
    preset() {
      return BUTTON_PRESETS[this.type] ?? {}
    },
    displayLabel() {
      return this.label ?? this.preset.label ?? ''
    },
    classes() {
      const variant = this.variant ?? this.preset.variant
      return [
        VARIANT_CLASS[variant] ?? 'btn-ghost',
        {
          'app-btn--danger': this.preset.danger,
          'app-btn--success': this.preset.tone === 'success',
        },
      ]
    },
  },
  emits: ['click'],
}
</script>

<style scoped>
.app-btn--danger {
  color: #ef4444;
}
.app-btn--danger:hover:not(:disabled) {
  background-color: #fef2f2;
  color: #dc2626;
}
.app-btn--success {
  color: #16a34a;
}
.app-btn--success:hover:not(:disabled) {
  background-color: #f0fdf4;
  color: #15803d;
}
</style>