import { getThemeCssVars } from '../../data/themes'

/**
 * @param {object} props
 * @param {string} props.themeKey
 * @param {string} props.title
 * @param {string} props.description
 */
export function ThemeShowcaseCard({ themeKey, title, description }) {
  const vars = getThemeCssVars(themeKey)
  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-1 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-stone-700/80 dark:bg-stone-900 text-stone-900 dark:text-stone-100"
      style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      <div
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-violet-200/30 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100 dark:via-fuchsia-200/20"
        aria-hidden
      />
      <div
        className="relative overflow-hidden rounded-[0.875rem] px-5 pb-5 pt-6"
        style={{ ...vars, background: 'var(--vk-bg)' }}
      >
        <div
          className="rounded-[var(--vk-radius-sm)] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider"
          style={{
            fontFamily: 'var(--vk-font-body)',
            background: 'var(--vk-surface)',
            color: 'var(--vk-muted)',
            border: 'var(--vk-border-width) var(--vk-border-style) var(--vk-border)',
          }}
        >
          Live token preview
        </div>
        <h3
          className="mt-4 text-lg leading-tight sm:text-xl"
          style={{
            fontFamily: 'var(--vk-font-heading)',
            fontWeight: 'var(--vk-heading-weight)',
            color: 'var(--vk-text)',
            letterSpacing: 'var(--vk-heading-tracking)',
          }}
        >
          {title}
        </h3>
        <p
          className="mt-2 text-sm leading-relaxed"
          style={{
            fontFamily: 'var(--vk-font-body)',
            color: 'var(--vk-muted)',
          }}
        >
          {description}
        </p>
        <div
          className="mt-5 inline-flex text-xs font-semibold transition-transform duration-200 group-hover:translate-x-0.5"
          style={{
            fontFamily: 'var(--vk-font-body)',
            color: 'var(--vk-accent-contrast)',
            background: 'var(--vk-accent)',
            padding: 'var(--vk-button-pad-y) var(--vk-button-pad-x)',
            borderRadius: 'var(--vk-radius-sm)',
            border:
              'var(--vk-border-width) var(--vk-border-style) var(--vk-border)',
            boxShadow: 'var(--vk-shadow)',
            textTransform: 'var(--vk-button-transform)',
          }}
        >
          Sample CTA
        </div>
      </div>
    </article>
  )
}
