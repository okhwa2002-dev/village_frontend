<template lang="pug">
div.max-w-6xl.mx-auto.px-4.py-12
  h1.page-title 메뉴 관리

  div.alert-error.mb-6(v-if="error") {{ error }}

  .flex.gap-6.mt-6
    div.w-64.flex-shrink-0
      .flex.items-center.justify-between.mb-3
        h2.section-title 메뉴 목록
        button.btn.btn-primary(@click="startAdd(null)")
          span.i-lucide-plus.mr-1
          | 추가
      div.card.p-0.overflow-hidden
        div.text-gray-400.text-sm.text-center.py-8(v-if="loading") 로딩 중...
        div.text-gray-400.text-sm.text-center.py-8(v-else-if="tree.length === 0") 메뉴가 없습니다
        div.py-2(v-else)
          menu-tree-node(
            v-for="node in tree"
            :key="node.id"
            :node="node"
            :depth="0"
            :selected="selectedMenu"
            @select="selectMenu"
          )

    div.flex-1.min-w-0
      div.flex.items-center.justify-center.h-64.text-gray-400(v-if="mode === null")
        div.text-center
          span.i-lucide-mouse-pointer-click.text-4xl.mb-2.block
          p 좌측에서 메뉴를 선택하세요

      div(v-else)
        .flex.items-center.justify-between.mb-4
          div
            h2.section-title {{ mode === 'add' ? '메뉴 추가' : selectedMenu.name }}
            p.text-xs.text-gray-400(class="mt-0.5" v-if="mode === 'add' && addParentId")
              | 상위 메뉴: {{ getParentName(addParentId) }}
            p.text-xs.text-gray-400(class="mt-0.5" v-else-if="mode === 'edit' && selectedMenu.parentId")
              | 상위 메뉴: {{ getParentName(selectedMenu.parentId) }}
          div.flex.gap-2(v-if="mode === 'edit'")
            button.btn.btn-ghost(@click="startAdd(selectedMenu.id)")
              span.i-lucide-plus.mr-1
              | 하위 추가
            button.btn.btn-ghost.text-red-500(class="hover:bg-red-50" @click="handleDelete" :disabled="deleting")
              | {{ deleting ? '삭제 중...' : '삭제' }}

        div.card.p-6
          div.space-y-4
            div
              label.form-label 메뉴명 *
              input.form-input(v-model="form.name" placeholder="예: 상품관리")
            div
              label.form-label URL
              input.form-input(v-model="form.path" placeholder="예: /admin/products")
            div
              label.form-label 순서
              input.form-input(v-model.number="form.sortOrder" type="number" min="0")
            div
              label.form-label 설명
              input.form-input(v-model="form.description" placeholder="선택 입력")
            div
              label.form-label 사용여부
              select.form-input(v-model="form.useYn")
                option(value="Y") 사용
                option(value="N") 미사용
            div.form-error(v-if="formError") {{ formError }}
          .flex.justify-end.gap-3.mt-6
            button.btn.btn-ghost(v-if="mode === 'add'" @click="cancelAdd" :disabled="saving") 취소
            button.btn.btn-primary(@click="handleSubmit" :disabled="saving")
              | {{ saving ? '저장 중...' : mode === 'add' ? '추가' : '저장' }}
</template>

<script>
import { deleteMenu, fetchMenus, postMenu, putMenu } from '@/api/menuApi'

import MenuTreeNode from './MenuTreeNode.vue'

export default {
  name: 'AdminSettingsMenusPage',
  components: { MenuTreeNode },
  computed: {
    tree() {
      return this.buildTree(this.menus, null)
    },
  },
  async mounted() {
    this.loading = true
    try {
      this.menus = await fetchMenus()
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
  data() {
    return {
      menus: [],
      loading: false,
      error: null,
      selectedMenu: null,
      mode: null,
      addParentId: null,
      form: { name: '', path: '', description: '', sortOrder: 0, useYn: 'Y' },
      formError: null,
      saving: false,
      deleting: false,
    }
  },
  methods: {
    buildTree(list, parentId) {
      return list
        .filter((m) => m.parentId === parentId)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((m) => ({ ...m, children: this.buildTree(list, m.id) }))
    },
    getParentName(parentId) {
      const parent = this.menus.find((m) => m.id === parentId)
      return parent ? parent.name : ''
    },
    selectMenu(node) {
      this.selectedMenu = node
      this.mode = 'edit'
      this.formError = null
      this.form = {
        name: node.name,
        path: node.path || '',
        description: node.description || '',
        sortOrder: node.sortOrder,
        useYn: node.useYn,
      }
    },
    startAdd(parentId) {
      this.mode = 'add'
      this.addParentId = parentId
      this.selectedMenu = null
      this.formError = null
      this.form = {
        name: '',
        path: '',
        description: '',
        sortOrder: this.menus.filter((m) => m.parentId === parentId).length,
        useYn: 'Y',
      }
    },
    cancelAdd() {
      this.mode = null
      this.addParentId = null
    },
    async handleSubmit() {
      if (!this.form.name.trim()) {
        this.formError = '메뉴명을 입력해주세요.'
        return
      }
      this.saving = true
      this.formError = null
      try {
        if (this.mode === 'add') {
          const created = await postMenu({
            parentId: this.addParentId || null,
            name: this.form.name,
            path: this.form.path || null,
            description: this.form.description || null,
            sortOrder: this.form.sortOrder,
            useYn: this.form.useYn,
          })
          this.menus.push(created)
          this.selectMenu({ ...created, children: [] })
        } else {
          const updated = await putMenu(this.selectedMenu.id, {
            name: this.form.name,
            path: this.form.path || null,
            description: this.form.description || null,
            sortOrder: this.form.sortOrder,
            useYn: this.form.useYn,
          })
          const idx = this.menus.findIndex((m) => m.id === updated.id)
          if (idx !== -1) this.menus.splice(idx, 1, updated)
          this.selectedMenu = { ...updated, children: this.selectedMenu.children }
        }
      } catch (e) {
        this.formError = e.message
      } finally {
        this.saving = false
      }
    },
    async handleDelete() {
      if (!window.confirm('메뉴를 삭제하시겠습니까? 하위 메뉴도 모두 삭제됩니다.')) return
      this.deleting = true
      try {
        await deleteMenu(this.selectedMenu.id)
        this.selectedMenu = null
        this.mode = null
        this.menus = await fetchMenus()
      } catch (e) {
        alert(e.message)
      } finally {
        this.deleting = false
      }
    },
  },
}
</script>