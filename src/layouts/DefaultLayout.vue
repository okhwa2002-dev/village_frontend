<template lang="pug">
div.min-h-screen.flex.flex-col
  AppNav
  main.flex-1.pt-14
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