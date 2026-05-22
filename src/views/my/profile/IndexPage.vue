<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";

const auth = useAuthStore();
</script>

<template>
  <div class="max-w-2xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-bold mb-8">내 프로필</h1>

    <div class="bg-gray-50 rounded-xl p-6 space-y-4">
      <div>
        <label class="text-sm text-gray-500 block mb-1">이름</label>
        <p class="font-medium">{{ auth.user?.name }}</p>
      </div>
      <div>
        <label class="text-sm text-gray-500 block mb-1">이메일</label>
        <p class="font-medium">{{ auth.user?.email }}</p>
      </div>
      <div>
        <label class="text-sm text-gray-500 block mb-1">역할</label>
        <p class="font-medium">{{ auth.user?.role }}</p>
      </div>
    </div>
  </div>
</template>
