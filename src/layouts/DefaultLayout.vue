<template lang="pug">
div
  AppNav
  main.pt-14.min-h-screen
    slot
  AppFooter
</template>

<script>
import AppFooter from '@/components/AppFooter.vue'
import AppNav from '@/components/AppNav.vue'

export default {
  name: 'DefaultLayout',
  components: { AppNav, AppFooter },
}
</script>