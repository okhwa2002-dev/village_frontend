// 공통 버튼 프리셋 정의.
// 각 페이지는 <app-button type="add" /> 처럼 정의된 이름(type)으로 버튼을 호출한다.
// 라벨/아이콘/스타일을 한 곳에서 관리하므로, 버튼 문구·아이콘 변경은 여기만 수정하면 된다.
// variant: primary | ghost | outline (base-components.scss의 .btn-* 클래스와 매핑)
export const BUTTON_PRESETS = {
  add: { label: '추가', icon: 'plus', variant: 'primary' },
  save: { label: '저장', icon: null, variant: 'primary' },
  edit: { label: '수정', icon: 'pencil', variant: 'ghost' },
  delete: { label: '삭제', icon: 'trash-2', variant: 'ghost', danger: true },
  download: { label: '다운로드', icon: 'download', variant: 'ghost' },
  upload: { label: '업로드', icon: 'upload', variant: 'ghost' },
  cancel: { label: '취소', icon: null, variant: 'ghost' },
  close: { label: '닫기', icon: null, variant: 'ghost' },
  confirm: { label: '확인', icon: null, variant: 'primary' },
  search: { label: '검색', icon: 'search', variant: 'primary' },
  approve: { label: '승인', icon: null, variant: 'ghost', tone: 'success' },
  reject: { label: '거절', icon: null, variant: 'ghost', danger: true },
}

// uno safelist 등록용 (동적 i-lucide-* 클래스 대비)
export const BUTTON_ICON_NAMES = Object.values(BUTTON_PRESETS)
  .map((p) => p.icon)
  .filter(Boolean)