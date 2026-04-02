import { DEFAULT_SECTION_ORDER } from '../data/themes'

const SECTIONS = ['hero', 'features', 'gallery', 'contact']

/**
 * @param {object} page
 */
export function clonePageState(page) {
  if (!page) return null
  const order = Array.isArray(page.sectionOrder) ? page.sectionOrder : DEFAULT_SECTION_ORDER
  const filtered = order.filter((s) => SECTIONS.includes(s))
  const sectionOrder =
    filtered.length > 0 ? filtered : [...DEFAULT_SECTION_ORDER]

  return {
    _id: page._id,
    title: page.title ?? '',
    slug: page.slug ?? '',
    status: page.status ?? 'draft',
    themeKey: page.themeKey ?? 'minimal',
    sectionOrder,
    hero: {
      title: page.hero?.title ?? '',
      subtitle: page.hero?.subtitle ?? '',
      buttonText: page.hero?.buttonText ?? '',
      buttonUrl: page.hero?.buttonUrl ?? '',
    },
    features: (page.features || []).map((f) => ({
      title: f.title ?? '',
      description: f.description ?? '',
    })),
    gallery: (page.gallery || []).map((g) => ({
      imageUrl: g.imageUrl ?? '',
      alt: g.alt ?? '',
    })),
    contact: {
      heading: page.contact?.heading ?? '',
      subtext: page.contact?.subtext ?? '',
    },
    viewCount: page.viewCount,
    publishedAt: page.publishedAt,
  }
}

/**
 * @param {ReturnType<typeof clonePageState>} a
 * @param {ReturnType<typeof clonePageState>} b
 */
export function isPageStateEqual(a, b) {
  if (!a || !b) return a === b
  return JSON.stringify(a) === JSON.stringify(b)
}

/**
 * @param {ReturnType<typeof clonePageState>} draft
 */
export function toUpdatePayload(draft) {
  return {
    id: draft._id,
    title: draft.title,
    slug: draft.slug,
    themeKey: draft.themeKey,
    sectionOrder: draft.sectionOrder,
    hero: draft.hero,
    features: draft.features,
    gallery: draft.gallery,
    contact: draft.contact,
  }
}
