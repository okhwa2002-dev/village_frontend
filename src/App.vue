<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import DefaultLayout from "@/layouts/DefaultLayout.vue";
import AdminLayout from "@/layouts/AdminLayout.vue";

const route = useRoute();
const layout = computed(() => route.meta.layout ?? "default");
</script>

<template>
  <AdminLayout v-if="layout === 'admin'">
    <RouterView />
  </AdminLayout>
  <DefaultLayout v-else>
    <RouterView />
  </DefaultLayout>
</template>
