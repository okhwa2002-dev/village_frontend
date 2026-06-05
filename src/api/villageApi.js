import client from './request'

export function fetchContents() {
  return client.get('/village')
}

export function fetchContentsBySection(section) {
  return client.get(`/village/${section}`)
}

export function fetchAdminContents() {
  return client.get('/admin/village')
}

export function postContent(data) {
  return client.post('/admin/village', data)
}

export function putContent(id, data) {
  return client.put(`/admin/village/${id}`, data)
}

export function deleteContent(id) {
  return client.delete(`/admin/village/${id}`)
}