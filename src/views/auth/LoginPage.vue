<script setup lang="ts">
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();

const email = ref("");
const password = ref("");
const error = ref("");

async function handleLogin() {
  error.value = "";
  // TODO: API 연동
}
</script>

<template>
  <div class="max-w-md mx-auto px-4 py-16">
    <h1 class="text-2xl font-bold text-center mb-8">로그인</h1>

    <form @submit.prevent="handleLogin" class="space-y-4">
      <div>
        <label class="text-sm text-gray-600 block mb-1">이메일</label>
        <input v-model="email" type="email" required placeholder="이메일을 입력하세요"
          class="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500" />
      </div>
      <div>
        <label class="text-sm text-gray-600 block mb-1">비밀번호</label>
        <input v-model="password" type="password" required placeholder="비밀번호를 입력하세요"
          class="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500" />
      </div>
      <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>
      <button type="submit"
        class="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800">
        로그인
      </button>
    </form>

    <p class="text-center text-sm text-gray-500 mt-6">
      계정이 없으신가요?
      <RouterLink to="/auth/register" class="text-green-700 font-medium">회원가입</RouterLink>
    </p>
  </div>
</template>
