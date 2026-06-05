import client from './request'

export function login(loginId, password) {
  return client.post('/auth/login', { loginId, password })
}

export function register(data) {
  return client.post('/auth/register', data)
}

export function me() {
  return client.get('/auth/me')
}

export function logout(refreshToken) {
  return client.post('/auth/logout', { refreshToken })
}