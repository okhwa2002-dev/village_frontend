<template lang="pug">
component(:is="layout")
  router-view
</template>

<script>
import AdminLayout from '@/layouts/AdminLayout.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

export default {
  name: 'App',
  components: { DefaultLayout, AdminLayout },
  computed: {
    layout() {
      return this.$route.meta.layout === 'admin' ? AdminLayout : DefaultLayout
    },
  },
}
</script>