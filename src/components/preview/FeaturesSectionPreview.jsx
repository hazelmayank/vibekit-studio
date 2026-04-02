export function FeaturesSectionPreview({ features }) {
  const list = Array.isArray(features) ? features : []

  return (
    <section
      className="px-5 py-14 @sm:px-8 @sm:py-16 @lg:py-20"
      style={{ background: 'var(--vk-surface)' }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2 @sm:gap-5 @lg:grid-cols-3">
          {list.length === 0 ? (
            <p
              className="col-span-full text-center"
              style={{ fontFamily: 'var(--vk-font-body)', color: 'var(--vk-muted)' }}
            >
              Add feature cards in the editor.
            </p>
          ) : (
            list.map((f, i) => (
              <article
                key={i}
                className="p-5 transition-transform duration-200 hover:-translate-y-0.5 @sm:p-6"
                style={{
                  background: 'var(--vk-bg)',
                  borderRadius: 'var(--vk-radius)',
                  border:
                    'var(--vk-border-width) var(--vk-border-style) var(--vk-border)',
                  boxShadow: 'var(--vk-shadow)',
                }}
              >
                <h3
                  className="text-lg @sm:text-xl"
                  style={{
                    fontFamily: 'var(--vk-font-heading)',
                    fontWeight: 'var(--vk-heading-weight)',
                    color: 'var(--vk-text)',
                  }}
                >
                  {f.title || `Feature ${i + 1}`}
                </h3>
                <p
                  className="mt-2 text-pretty"
                  style={{
                    fontFamily: 'var(--vk-font-body)',
                    fontSize: 'var(--vk-body-size)',
                    color: 'var(--vk-muted)',
                    lineHeight: 1.6,
                  }}
                >
                  {f.description || 'Description'}
                </p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
