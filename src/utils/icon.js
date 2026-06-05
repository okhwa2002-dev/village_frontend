// lucide 아이콘 클래스를 정규화한다.
// API/DB에 'map-pin' 또는 'i-lucide-map-pin' 어느 형식으로 저장되어 있어도
// 항상 'i-lucide-map-pin' 형태의 유효한 클래스를 반환한다.
export function iconClass(icon) {
  if (!icon) return ''
  return icon.startsWith('i-lucide-') ? icon : `i-lucide-${icon}`
}