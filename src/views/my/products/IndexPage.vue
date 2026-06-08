<template lang="pug">
div.max-w-4xl.mx-auto.px-4.py-12
  .flex.items-center.justify-between.mb-6
    h1.page-title 내 상품 관리
    app-button(type="add" label="상품 등록" @click="openForm(null)")

  div.text-center.py-12.text-gray-400(v-if="loading")
    span 로딩 중...

  div.alert-error.mb-6(v-else-if="error") {{ error }}

  template(v-else)
    div.text-center.py-16.text-gray-400(v-if="products.length === 0")
      span.i-lucide-package-open.text-5xl.mb-3.block
      p 등록된 상품이 없습니다.

    div.card.p-0.overflow-hidden(v-else)
      table.w-full.text-sm
        thead.bg-gray-50
          tr.text-left
            th.px-4.py-3.font-medium.text-gray-600 상품명
            th.px-4.py-3.font-medium.text-gray-600 카테고리
            th.px-4.py-3.font-medium.text-gray-600.text-right 가격
            th.px-4.py-3.font-medium.text-gray-600.text-right 재고
            th.px-4.py-3.font-medium.text-gray-600.text-center 상태
        tbody
          tr.border-t.cursor-pointer(
            class="hover:bg-gray-50"
            v-for="product in products"
            :key="product.id"
            @click="openForm(product)"
          )
            td.px-4.py-3.font-medium {{ product.name }}
            td.px-4.py-3.text-gray-500 {{ product.category }}
            td.px-4.py-3.text-right {{ product.price.toLocaleString() }}원
            td.px-4.py-3.text-right {{ product.stock }}개
            td.px-4.py-3.text-center
              span.badge(:class="statusBadgeClass(product.status)") {{ statusLabel(product.status) }}

  div.fixed.inset-0.z-50.flex.items-center.justify-center(v-if="formVisible")
    div.absolute.inset-0.bg-black.bg-opacity-40(@click="closeForm")
    div.relative.bg-white.rounded-xl.shadow-xl.w-full.max-w-md.p-6.mx-4
      h2.text-lg.font-bold.mb-5 {{ editing ? '상품 수정' : '상품 등록' }}
      div.space-y-4
        div
          label.form-label 상품명 *
          input.form-input(v-model="form.name" placeholder="상품명을 입력하세요")
        div
          label.form-label 카테고리 *
          select.form-input(v-model="form.category")
            option(value="" disabled) 카테고리를 선택하세요
            option(v-for="cat in categories" :key="cat" :value="cat") {{ cat }}
        div.grid.grid-cols-2.gap-4
          div
            label.form-label 가격 (원) *
            input.form-input(v-model.number="form.price" type="number" min="0" placeholder="0")
          div
            label.form-label 재고 (개) *
            input.form-input(v-model.number="form.stock" type="number" min="0" placeholder="0")
        div(v-if="editing")
          label.form-label 상태
          select.form-input(v-model="form.status")
            option(value="ACTIVE") 판매중
            option(value="HIDDEN") 숨김
            option(value="SOLDOUT") 품절
        div
          label.form-label 상품 설명
          textarea.form-input(v-model="form.description" rows="3" placeholder="상품에 대한 설명을 입력하세요")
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
            :label="editing ? '수정' : '등록'"
            :loading="saving"
            loading-text="저장 중..."
            @click="handleSubmit"
          )
</template>

<script>
import { deleteProduct, fetchMyProducts, postProduct, putProduct } from '@/api/productApi'

import AppButton from '@/components/AppButton.vue'

export default {
  name: 'MyProductsPage',
  components: { AppButton },
  async mounted() {
    this.loading = true
    try {
      this.products = await fetchMyProducts()
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
  data() {
    return {
      products: [],
      loading: false,
      error: null,
      formVisible: false,
      editing: null,
      form: { name: '', category: '', price: 0, stock: 0, description: '', status: 'ACTIVE' },
      formError: null,
      saving: false,
      deleting: false,
      categories: ['채소', '과일', '곡류', '버섯', '나물', '된장/간장', '육류', '수산물', '가공식품', '기타'],
    }
  },
  methods: {
    statusLabel(status) {
      return { ACTIVE: '판매중', HIDDEN: '숨김', SOLDOUT: '품절' }[status] ?? status
    },
    statusBadgeClass(status) {
      return status === 'ACTIVE' ? 'badge-green' : 'badge-gray'
    },
    openForm(product) {
      this.formError = null
      if (product) {
        this.editing = product
        this.form = {
          name: product.name,
          category: product.category,
          price: product.price,
          stock: product.stock,
          description: product.description ?? '',
          status: product.status,
        }
      } else {
        this.editing = null
        this.form = { name: '', category: '', price: 0, stock: 0, description: '', status: 'ACTIVE' }
      }
      this.formVisible = true
    },
    closeForm() {
      this.formVisible = false
    },
    async handleSubmit() {
      if (!this.form.name.trim()) {
        this.formError = '상품명을 입력해주세요.'
        return
      }
      if (!this.form.category) {
        this.formError = '카테고리를 선택해주세요.'
        return
      }
      this.saving = true
      this.formError = null
      try {
        if (this.editing) {
          const updated = await putProduct(this.editing.id, this.form)
          const idx = this.products.findIndex((p) => p.id === this.editing.id)
          if (idx !== -1) this.products.splice(idx, 1, updated)
        } else {
          const created = await postProduct(this.form)
          this.products.unshift(created)
        }
        this.closeForm()
      } catch (e) {
        this.formError = e.message
      } finally {
        this.saving = false
      }
    },
    async handleDelete() {
      if (!window.confirm('이 상품을 삭제하시겠습니까?')) return
      this.deleting = true
      try {
        await deleteProduct(this.editing.id)
        this.products = this.products.filter((p) => p.id !== this.editing.id)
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