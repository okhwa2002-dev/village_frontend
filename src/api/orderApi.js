import client from './request'

export function fetchAdminOrders() {
  return client.get('/admin/orders')
}

export function updateOrderStatus(id, status) {
  return client.patch(`/admin/orders/${id}/status`, { status })
}