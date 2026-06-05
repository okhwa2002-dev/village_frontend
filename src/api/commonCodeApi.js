import client from './request'

export function fetchGroups() {
  return client.get('/admin/common-code-groups')
}

export function postGroup(data) {
  return client.post('/admin/common-code-groups', data)
}

export function putGroup(id, data) {
  return client.put(`/admin/common-code-groups/${id}`, data)
}

export function deleteGroup(id) {
  return client.delete(`/admin/common-code-groups/${id}`)
}

export function fetchCodes(groupId) {
  return client.get(`/admin/common-code-groups/${groupId}/codes`)
}

export async function fetchCodesByGroupCode(groupCode) {
  const groups = await fetchGroups()
  const group = groups.find((g) => g.code === groupCode)
  if (!group) return []
  return fetchCodes(group.id)
}

export function postCode(groupId, data) {
  return client.post(`/admin/common-code-groups/${groupId}/codes`, data)
}

export function putCode(id, data) {
  return client.put(`/admin/common-codes/${id}`, data)
}

export function deleteCode(id) {
  return client.delete(`/admin/common-codes/${id}`)
}