import client from './request'

export function fetchPublicMenus() {
  return client.get('/menus')
}

export function fetchMenus() {
  return client.get('/admin/menus')
}

export function postMenu(data) {
  return client.post('/admin/menus', data)
}

export function putMenu(id, data) {
  return client.put(`/admin/menus/${id}`, data)
}

export function deleteMenu(id) {
  return client.delete(`/admin/menus/${id}`)
}