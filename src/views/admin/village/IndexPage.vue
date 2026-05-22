<script setup lang="ts">
import { ref } from "vue";

const villageInfo = ref({
  name: "",
  description: "",
  address: "",
  phone: "",
});
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-8">마을 정보 관리</h1>
    <div class="bg-white rounded-xl shadow-sm p-6 max-w-2xl space-y-4">
      <div>
        <label class="text-sm text-gray-500 block mb-1">마을 이름</label>
        <input v-model="villageInfo.name" type="text"
          class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
      </div>
      <div>
        <label class="text-sm text-gray-500 block mb-1">소개</label>
        <textarea v-model="villageInfo.description" rows="4"
          class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none"></textarea>
      </div>
      <div>
        <label class="text-sm text-gray-500 block mb-1">주소</label>
        <input v-model="villageInfo.address" type="text"
          class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
      </div>
      <div>
        <label class="text-sm text-gray-500 block mb-1">연락처</label>
        <input v-model="villageInfo.phone" type="tel"
          class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
      </div>
      <button class="bg-green-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-green-800">
        저장
      </button>
    </div>
  </div>
</template>
