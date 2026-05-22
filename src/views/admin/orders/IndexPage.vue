<template>
  <div>
    <h1 class="text-2xl font-bold mb-8">주문 관리</h1>
    <div class="bg-white rounded-xl shadow-sm overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-500">
          <tr>
            <th class="text-left px-4 py-3">주문번호</th>
            <th class="text-left px-4 py-3">회원</th>
            <th class="text-left px-4 py-3">금액</th>
            <th class="text-left px-4 py-3">상태</th>
            <th class="text-left px-4 py-3">일시</th>
            <th class="text-left px-4 py-3">관리</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-t border-gray-100">
            <td class="px-4 py-4 text-gray-400 text-center" colspan="6">데이터를 불러오는 중...</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
