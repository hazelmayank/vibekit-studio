export function HeroSectionPreview({ hero }) {
  const title = hero?.title ?? ''
  const subtitle = hero?.subtitle ?? ''
  const buttonText = hero?.buttonText ?? ''
  const buttonUrl = hero?.buttonUrl ?? '#'

  return (
    <section
      className="border-b px-5 py-16 @sm:px-8 @sm:py-20 @lg:py-28"
      style={{
        borderColor: 'var(--vk-border)',
        borderStyle: 'var(--vk-border-style)',
        borderWidth: '0 0 var(--vk-border-width) 0',
        background: 'var(--vk-bg)',
      }}
    >
      <div className="mx-auto max-w-3xl text-center">
        <h1
          className="text-balance text-2xl leading-[1.12] @sm:text-4xl @lg:text-5xl"
          style={{
            fontFamily: 'var(--vk-font-heading)',
            fontWeight: 'var(--vk-heading-weight)',
            color: 'var(--vk-text)',
            letterSpacing: 'var(--vk-heading-tracking)',
          }}
        >
          {title || 'Your headline'}
        </h1>
        <p
          className="mx-auto mt-4 max-w-xl text-balance @sm:mt-5"
          style={{
            fontFamily: 'var(--vk-font-body)',
            fontSize: 'var(--vk-body-size)',
            color: 'var(--vk-muted)',
            lineHeight: 1.65,
          }}
        >
          {subtitle || 'Supporting line goes here.'}
        </p>
        {buttonText ? (
          <div className="mt-8 @sm:mt-10">
            <a
              href={buttonUrl || '#'}
              className="inline-block transition-transform duration-200 hover:translate-y-[-1px] active:translate-y-0"
              style={{
                fontFamily: 'var(--vk-font-body)',
                background: 'var(--vk-accent)',
                color: 'var(--vk-accent-contrast)',
                padding: 'var(--vk-button-pad-y) var(--vk-button-pad-x)',
                borderRadius: 'var(--vk-radius-sm)',
                boxShadow: 'var(--vk-shadow)',
                border:
                  'var(--vk-border-width) var(--vk-border-style) var(--vk-border)',
                textTransform: 'var(--vk-button-transform)',
                fontWeight: 600,
                fontSize: '0.9375rem',
                textDecoration: 'none',
              }}
            >
              {buttonText}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}
