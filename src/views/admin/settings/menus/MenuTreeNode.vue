<template lang="pug">
div
  div.flex.items-center.py-1.rounded.cursor-pointer.select-none.pr-3(
    :class="selected && selected.id === node.id ? 'bg-green-50 text-green-700' : 'text-gray-700 hover:bg-gray-50'"
    :style="{ paddingLeft: (depth * 16 + 8) + 'px' }"
    @click="$emit('select', node)"
  )
    span.w-5.h-5.flex-shrink-0.flex.items-center.justify-center(class="mr-0.5"
      v-if="node.children && node.children.length"
      @click.stop="open = !open"
    )
      span.text-xs.text-gray-400(:class="open ? 'i-lucide-chevron-down' : 'i-lucide-chevron-right'")
    span.w-5.h-5.flex-shrink-0(v-else)
    span.flex-1.truncate.text-sm {{ node.name }}
    span.text-xs.text-gray-400.ml-2.flex-shrink-0(v-if="node.useYn === 'N'") 미사용

  div(v-if="open && node.children && node.children.length")
    menu-tree-node(
      v-for="child in node.children"
      :key="child.id"
      :node="child"
      :depth="depth + 1"
      :selected="selected"
      @select="$emit('select', $event)"
    )
</template>

<script>
export default {
  name: 'MenuTreeNode',
  props: {
    node: { type: Object, required: true },
    depth: { type: Number, default: 0 },
    selected: { type: Object, default: null },
  },
  emits: ['select'],
  data() {
    return { open: true }
  },
}
</script>