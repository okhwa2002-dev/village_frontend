import client from './request'

export function fetchAdminFarmers(page = 1, limit = 20, filters = {}) {
  const params = { page, limit }
  if (filters.searchText) params.keyword = filters.searchText
  if (filters.status?.length) params.status = filters.status.join(',')
  return client.get('/admin/farmers', { params })
}

export function exportFarmersExcel(filters = {}) {
  const params = {}
  if (filters.searchText) params.keyword = filters.searchText
  if (filters.status?.length) params.status = filters.status.join(',')
  return client.get('/admin/farmers/export', { params, responseType: 'blob' })
}

export function approveFarmer(id) {
  return client.patch(`/admin/farmers/${id}/approve`)
}

export function rejectFarmer(id) {
  return client.patch(`/admin/farmers/${id}/reject`)
}