import { Label } from '../ui/Label'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { Button } from '../ui/Button'

const SECTION_LABEL = {
  hero: 'Hero',
  features: 'Features',
  gallery: 'Gallery',
  contact: 'Contact',
}

/**
 * @param {object} props
 * @param {object | null} props.draft
 * @param {import('react').Dispatch<import('react').SetStateAction<any>>} props.setDraft
 */
export function PageEditorPanels({ draft, setDraft }) {
  if (!draft) return null

  function updateHero(patch) {
    setDraft((d) => ({ ...d, hero: { ...d.hero, ...patch } }))
  }

  function updateContact(patch) {
    setDraft((d) => ({ ...d, contact: { ...d.contact, ...patch } }))
  }

  function moveSection(index, dir) {
    setDraft((d) => {
      const order = [...d.sectionOrder]
      const next = index + dir
      if (next < 0 || next >= order.length) return d
      ;[order[index], order[next]] = [order[next], order[index]]
      return { ...d, sectionOrder: order }
    })
  }

  function updateFeature(i, patch) {
    setDraft((d) => {
      const features = [...d.features]
      features[i] = { ...features[i], ...patch }
      return { ...d, features }
    })
  }

  function addFeature() {
    setDraft((d) => {
      if (d.features.length >= 6) return d
      return {
        ...d,
        features: [...d.features, { title: 'New feature', description: '' }],
      }
    })
  }

  function removeFeature(i) {
    setDraft((d) => {
      if (d.features.length <= 3) return d
      const features = d.features.filter((_, j) => j !== i)
      return { ...d, features }
    })
  }

  function updateGallery(i, patch) {
    setDraft((d) => {
      const gallery = [...d.gallery]
      gallery[i] = { ...gallery[i], ...patch }
      return { ...d, gallery }
    })
  }

  function addGallery() {
    setDraft((d) => {
      if (d.gallery.length >= 8) return d
      return {
        ...d,
        gallery: [
          ...d.gallery,
          { imageUrl: 'https://picsum.photos/800/600', alt: '' },
        ],
      }
    })
  }

  function removeGallery(i) {
    setDraft((d) => {
      if (d.gallery.length <= 3) return d
      const gallery = d.gallery.filter((_, j) => j !== i)
      return { ...d, gallery }
    })
  }

  return (
    <div className="space-y-8 pb-8">
      <section className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm sm:p-5 dark:border-stone-700/90 dark:bg-stone-900 dark:shadow-none">
        <h3 className="text-sm font-semibold text-stone-900 dark:text-white">Page URL</h3>
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          Public address:{' '}
          <span className="font-mono text-stone-700 dark:text-stone-300">/p/{draft.slug || 'your-slug'}</span>
        </p>
        <div className="mt-4">
          <Label htmlFor="page-slug">Slug</Label>
          <Input
            id="page-slug"
            value={draft.slug}
            onChange={(e) =>
              setDraft((d) => ({ ...d, slug: e.target.value.toLowerCase() }))
            }
            className="font-mono text-sm dark:border-stone-600 dark:bg-stone-800 dark:text-stone-100"
            spellCheck={false}
            autoComplete="off"
          />
          <p className="mt-1.5 text-xs text-stone-500 dark:text-stone-400">
            Lowercase letters, numbers, and hyphens. Save to apply.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm sm:p-5 dark:border-stone-700/90 dark:bg-stone-900 dark:shadow-none">
        <h3 className="text-sm font-semibold text-stone-900 dark:text-white">Section order</h3>
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          Reorder how sections appear on your page.
        </p>
        <ol className="mt-4 space-y-2">
          {draft.sectionOrder.map((key, index) => (
            <li
              key={key}
              className="flex items-center justify-between gap-2 rounded-xl border border-stone-100 bg-stone-50/80 px-3 py-2.5 dark:border-stone-700 dark:bg-stone-800/50"
            >
              <span className="text-sm font-medium text-stone-800 dark:text-stone-100">
                {SECTION_LABEL[key] || key}
              </span>
              <span className="flex gap-1">
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="!h-9 !w-9 shrink-0"
                  aria-label={`Move ${SECTION_LABEL[key]} up`}
                  disabled={index === 0}
                  onClick={() => moveSection(index, -1)}
                >
                  ↑
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="!h-9 !w-9 shrink-0"
                  aria-label={`Move ${SECTION_LABEL[key]} down`}
                  disabled={index === draft.sectionOrder.length - 1}
                  onClick={() => moveSection(index, 1)}
                >
                  ↓
                </Button>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm sm:p-5 dark:border-stone-700/90 dark:bg-stone-900 dark:shadow-none">
        <h3 className="text-sm font-semibold text-stone-900 dark:text-white">Hero</h3>
        <div className="mt-4 space-y-3">
          <div>
            <Label htmlFor="hero-title">Title</Label>
            <Input
              id="hero-title"
              value={draft.hero.title}
              onChange={(e) => updateHero({ title: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="hero-sub">Subtitle</Label>
            <Textarea
              id="hero-sub"
              rows={3}
              value={draft.hero.subtitle}
              onChange={(e) => updateHero({ subtitle: e.target.value })}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="hero-btn">Button text</Label>
              <Input
                id="hero-btn"
                value={draft.hero.buttonText}
                onChange={(e) => updateHero({ buttonText: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="hero-url">Button URL</Label>
              <Input
                id="hero-url"
                value={draft.hero.buttonUrl}
                onChange={(e) => updateHero({ buttonUrl: e.target.value })}
                placeholder="https://"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm sm:p-5 dark:border-stone-700/90 dark:bg-stone-900 dark:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-stone-900 dark:text-white">Features</h3>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={addFeature}
            disabled={draft.features.length >= 6}
          >
            Add card
          </Button>
        </div>
        <p className="mt-1 text-xs text-stone-500">Between 3 and 6 cards.</p>
        <div className="mt-4 space-y-4">
          {draft.features.map((f, i) => (
            <div
              key={i}
              className="rounded-xl border border-stone-100 bg-stone-50/50 p-3 dark:border-stone-700 dark:bg-stone-800/40"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Card {i + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="!h-8 text-red-600 hover:bg-red-50"
                  disabled={draft.features.length <= 3}
                  onClick={() => removeFeature(i)}
                >
                  Remove
                </Button>
              </div>
              <div className="space-y-2">
                <Input
                  value={f.title}
                  onChange={(e) => updateFeature(i, { title: e.target.value })}
                  placeholder="Title"
                />
                <Textarea
                  rows={2}
                  value={f.description}
                  onChange={(e) =>
                    updateFeature(i, { description: e.target.value })
                  }
                  placeholder="Description"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm sm:p-5 dark:border-stone-700/90 dark:bg-stone-900 dark:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-stone-900 dark:text-white">Gallery</h3>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={addGallery}
            disabled={draft.gallery.length >= 8}
          >
            Add image
          </Button>
        </div>
        <p className="mt-1 text-xs text-stone-500">Between 3 and 8 images.</p>
        <div className="mt-4 space-y-4">
          {draft.gallery.map((g, i) => (
            <div
              key={i}
              className="rounded-xl border border-stone-100 bg-stone-50/50 p-3 dark:border-stone-700 dark:bg-stone-800/40"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Image {i + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="!h-8 text-red-600 hover:bg-red-50"
                  disabled={draft.gallery.length <= 3}
                  onClick={() => removeGallery(i)}
                >
                  Remove
                </Button>
              </div>
              <div className="space-y-2">
                <Input
                  value={g.imageUrl}
                  onChange={(e) =>
                    updateGallery(i, { imageUrl: e.target.value })
                  }
                  placeholder="Image URL"
                />
                <Input
                  value={g.alt}
                  onChange={(e) => updateGallery(i, { alt: e.target.value })}
                  placeholder="Alt text"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm sm:p-5 dark:border-stone-700/90 dark:bg-stone-900 dark:shadow-none">
        <h3 className="text-sm font-semibold text-stone-900 dark:text-white">Contact</h3>
        <div className="mt-4 space-y-3">
          <div>
            <Label htmlFor="contact-head">Heading</Label>
            <Input
              id="contact-head"
              value={draft.contact.heading}
              onChange={(e) => updateContact({ heading: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="contact-sub">Subtext</Label>
            <Textarea
              id="contact-sub"
              rows={2}
              value={draft.contact.subtext}
              onChange={(e) => updateContact({ subtext: e.target.value })}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
