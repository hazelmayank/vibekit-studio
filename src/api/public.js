import { api } from './client'

export function getPublicPageBySlug(slug) {
  const q = new URLSearchParams({ slug })
  return api(`/api/public-page-by-slug?${q}`)
}

export function recordPageView(slug) {
  return api('/api/public-page-view', { method: 'POST', json: { slug } })
}

export function submitContact(slug, { name, email, message }) {
  return api('/api/public-page-contact', {
    method: 'POST',
    json: { slug, name, email, message },
  })
}
