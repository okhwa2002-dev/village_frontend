// blob을 브라우저 다운로드로 트리거한다.
export function downloadBlob(blob, filename) {
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.URL.revokeObjectURL(url)
}

// 응답의 Content-Disposition 헤더에서 파일명을 추출한다.
// 백엔드가 CORS exposedHeaders로 Content-Disposition을 노출해야 읽을 수 있다.
export function filenameFromResponse(response, fallback = 'download') {
  const cd = response.headers?.['content-disposition'] || ''
  // RFC 5987: filename*=UTF-8''%ED%95... (한글 등 비ASCII)
  const star = cd.match(/filename\*=UTF-8''([^;]+)/i)
  if (star) return decodeURIComponent(star[1])
  const quoted = cd.match(/filename="?([^"";]+)"?/i)
  if (quoted) return decodeURIComponent(quoted[1])
  return fallback
}