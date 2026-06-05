import client from './request'

export function fetchMyProducts() {
  return client.get('/farmers/me/products')
}

export function fetchProducts(params) {
  return client.get('/products', { params })
}

export function fetchProduct(id) {
  return client.get(`/products/${id}`)
}

export function postProduct(data) {
  return client.post('/products', data)
}

export function putProduct(id, data) {
  return client.put(`/products/${id}`, data)
}

export function deleteProduct(id) {
  return client.delete(`/products/${id}`)
}