import { api } from './client'

export function signup(email, password) {
  return api('/api/auth-signup', { method: 'POST', json: { email, password } })
}

export function login(email, password) {
  return api('/api/auth-login', { method: 'POST', json: { email, password } })
}

export function logout() {
  return api('/api/auth-logout', { method: 'POST', json: {} })
}
