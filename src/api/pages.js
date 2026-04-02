import { api } from './client'

export function listPages() {
  return api('/api/pages-list')
}

export function createPage(body) {
  return api('/api/pages-create', { method: 'POST', json: body })
}

export function getPage(id) {
  const q = new URLSearchParams({ id })
  return api(`/api/pages-get?${q}`)
}

export function updatePage(body) {
  return api('/api/pages-update', { method: 'PUT', json: body })
}

export function publishPage(id) {
  return api('/api/pages-publish', { method: 'POST', json: { id } })
}

export function unpublishPage(id) {
  return api('/api/pages-unpublish', { method: 'POST', json: { id } })
}

export function duplicatePage(id) {
  return api('/api/pages-duplicate', { method: 'POST', json: { id } })
}

export function listPageContacts(id, limit = 50) {
  const q = new URLSearchParams({ id, limit: String(limit) })
  return api(`/api/pages-contacts?${q}`)
}
