/** @param {string} raw */
export function slugifyInput(raw) {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** @param {string} slug */
export function isValidSlugFormat(slug) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
}
