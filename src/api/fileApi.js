import client from './request'

export function createFileGroup(refType) {
  return client.post('/file-groups', { refType })
}

export function uploadFiles(fileGroupId, files, extra = {}) {
  const fd = new FormData()
  fd.append('fileGroupId', fileGroupId)
  files.forEach((f) => fd.append('files', f))
  if (extra.isMainYn) fd.append('isMainYn', extra.isMainYn)
  if (extra.sortStartOrder != null) fd.append('sortStartOrder', extra.sortStartOrder)
  return client.post('/files', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
}

export function fetchFiles(fileGroupId) {
  return client.get(`/file-groups/${fileGroupId}/files`)
}

export function deleteFile(id) {
  return client.delete(`/files/${id}`)
}

// 정적 파일은 /api가 아닌 /files 경로로 서빙되므로 origin 기준으로 URL을 만든다.
export function fileUrl(path) {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  const origin = client.defaults.baseURL.replace(/\/api\/?$/, '')
  return origin + (path.startsWith('/') ? path : `/${path}`)
}