export function GallerySectionPreview({ gallery }) {
  const list = Array.isArray(gallery) ? gallery : []

  return (
    <section
      className="px-5 py-14 @sm:px-8 @sm:py-16 @lg:py-20"
      style={{ background: 'var(--vk-bg)' }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-[var(--vk-gallery-gap)] @sm:grid-cols-2 @lg:grid-cols-3">
          {list.length === 0 ? (
            <p
              className="col-span-full text-center"
              style={{ fontFamily: 'var(--vk-font-body)', color: 'var(--vk-muted)' }}
            >
              Add images to your gallery.
            </p>
          ) : (
            list.map((item, i) => (
              <figure
                key={i}
                className="overflow-hidden transition-opacity duration-200 hover:opacity-95"
                style={{
                  borderRadius: 'var(--vk-radius)',
                  border:
                    'var(--vk-border-width) var(--vk-border-style) var(--vk-border)',
                  boxShadow: 'var(--vk-shadow)',
                  background: 'var(--vk-surface)',
                }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-black/5">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.alt || ''}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="flex h-full items-center justify-center text-sm"
                      style={{
                        fontFamily: 'var(--vk-font-body)',
                        color: 'var(--vk-muted)',
                      }}
                    >
                      Image URL
                    </div>
                  )}
                </div>
                {item.alt ? (
                  <figcaption
                    className="px-3 py-2 text-sm"
                    style={{
                      fontFamily: 'var(--vk-font-body)',
                      color: 'var(--vk-muted)',
                    }}
                  >
                    {item.alt}
                  </figcaption>
                ) : null}
              </figure>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
