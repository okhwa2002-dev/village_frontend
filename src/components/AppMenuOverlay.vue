<template lang="pug">
teleport(to="body")
  transition(name="menu-overlay")
    div.menu-overlay(v-if="visible" @click.self="$emit('close')")
      div.menu-panel(@mouseenter="$emit('panel-enter')" @mouseleave="$emit('panel-leave')")
        div.menu-panel-header
          span.menu-panel-title 전체 메뉴
          button.menu-close-btn(@click="$emit('close')")
            span.i-lucide-x.text-xl
        div.menu-groups(v-if="visibleGroups.length")
          div.menu-group(v-for="group in visibleGroups" :key="group.groupId")
            div.menu-group-title
              span(v-if="group.groupIcon" :class="iconClass(group.groupIcon)")
              | {{ group.groupName }}
            ul.menu-items
              li(v-for="menu in group.menus" :key="menu.id")
                router-link.menu-item(:to="menu.path || '/'" @click="$emit('close')") {{ menu.name }}
        div.menu-empty(v-else)
          span.text-gray-400.text-sm 등록된 메뉴가 없습니다
</template>

<script>
import { mapStores } from 'pinia'

import { useAuthStore } from '@/stores/auth'
import { iconClass } from '@/utils/icon'

export default {
  name: 'AppMenuOverlay',
  props: {
    visible: { type: Boolean, default: false },
    menus: { type: Array, default: () => [] },
  },
  computed: {
    ...mapStores(useAuthStore),
    visibleGroups() {
      const isAdmin = this.authStore.user?.role === 'ADMIN'
      return this.menus
        .filter((g) => g.groupUseYn === 'Y')
        .map((g) => ({
          ...g,
          menus: g.menus.filter((m) => {
            if (m.visibleYn !== 'Y') return false
            if (m.path && m.path.startsWith('/admin')) return isAdmin
            return true
          }),
        }))
        .filter((g) => g.menus.length > 0)
    },
  },
  emits: ['close', 'panel-enter', 'panel-leave'],
  methods: {
    iconClass,
  },
}
</script>

<style>
.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.3);
}
.menu-panel {
  width: 100%;
  height: auto;
  max-height: 80vh;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  padding: 0 24px 24px;
  overflow-y: auto;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}
.menu-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 16px;
}
.menu-panel-title {
  font-size: 1rem;
  font-weight: 600;
  color: #111827;
}
.menu-close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: none;
  cursor: pointer;
  color: #6b7280;
  border-radius: 6px;
}
.menu-close-btn:hover {
  background: #f3f4f6;
  color: #111827;
}
.menu-groups {
  max-width: 100%;
  display: flex;
  flex-wrap: nowrap;
  justify-content: center;
  gap: 0;
  align-items: flex-start;
  overflow-x: auto;
}
.menu-group {
  flex: 0 0 200px;
  padding: 0 24px;
  border-right: 1px solid #e5e7eb;
}
.menu-group:first-child {
  padding-left: 0;
}
.menu-group:last-child {
  border-right: none;
}
.menu-group-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #111827;
  padding-bottom: 10px;
  border-bottom: 2px solid #16a34a;
  margin-bottom: 10px;
}
.menu-items {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.menu-item {
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  color: #4b5563;
  text-decoration: none;
  padding: 3px 0;
}
.menu-item:hover {
  color: #16a34a;
}
.menu-empty {
  max-width: 960px;
  margin: 0 auto;
}
.menu-overlay-enter-active {
  transition: opacity 0.2s ease;
}
.menu-overlay-leave-active {
  transition: opacity 0.15s ease;
}
.menu-overlay-enter-from,
.menu-overlay-leave-to {
  opacity: 0;
}
.menu-overlay-enter-active .menu-panel,
.menu-overlay-leave-active .menu-panel {
  transition: transform 0.2s ease;
}
.menu-overlay-enter-from .menu-panel,
.menu-overlay-leave-to .menu-panel {
  transform: translateY(-12px);
}
</style>
