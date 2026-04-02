const BASE = import.meta.env.VITE_API_BASE ?? ''

/**
 * @param {string} path
 * @param {RequestInit & { json?: unknown }} [options]
 */
export async function api(path, options = {}) {
  const { json: body, headers, ...rest } = options
  const res = await fetch(`${BASE}${path}`, {
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : options.body,
    ...rest,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.message || res.statusText || 'Request failed')
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}
