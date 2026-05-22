<script setup lang="ts">
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";

const router = useRouter();

const form = ref({
  email: "",
  password: "",
  name: "",
  role: "user" as "user" | "farmer",
});
const error = ref("");

async function handleRegister() {
  error.value = "";
  // TODO: API 연동
}
</script>

<template>
  <div class="max-w-md mx-auto px-4 py-16">
    <h1 class="text-2xl font-bold text-center mb-8">회원가입</h1>

    <form @submit.prevent="handleRegister" class="space-y-4">
      <div>
        <label class="text-sm text-gray-600 block mb-1">이름</label>
        <input v-model="form.name" type="text" required placeholder="이름을 입력하세요"
          class="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500" />
      </div>
      <div>
        <label class="text-sm text-gray-600 block mb-1">이메일</label>
        <input v-model="form.email" type="email" required placeholder="이메일을 입력하세요"
          class="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500" />
      </div>
      <div>
        <label class="text-sm text-gray-600 block mb-1">비밀번호</label>
        <input v-model="form.password" type="password" required placeholder="비밀번호를 입력하세요"
          class="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500" />
      </div>
      <div>
        <label class="text-sm text-gray-600 block mb-2">가입 유형</label>
        <div class="flex gap-4">
          <label class="flex items-center gap-2 cursor-pointer">
            <input v-model="form.role" type="radio" value="user" class="accent-green-700" />
            <span class="text-sm">일반 회원</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input v-model="form.role" type="radio" value="farmer" class="accent-green-700" />
            <span class="text-sm">농민 (승인 필요)</span>
          </label>
        </div>
      </div>
      <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>
      <button type="submit"
        class="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800">
        회원가입
      </button>
    </form>

    <p class="text-center text-sm text-gray-500 mt-6">
      이미 계정이 있으신가요?
      <RouterLink to="/auth/login" class="text-green-700 font-medium">로그인</RouterLink>
    </p>
  </div>
</template>
