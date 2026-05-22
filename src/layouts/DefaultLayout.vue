<script setup lang="ts">
import AppNav from "@/components/AppNav.vue";
import AppFooter from "@/components/AppFooter.vue";
</script>

<template>
  <div class="min-h-screen flex flex-col font-sans">
    <AppNav />
    <main class="flex-1 pt-14">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
