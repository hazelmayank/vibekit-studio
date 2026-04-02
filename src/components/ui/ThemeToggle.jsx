import { useUiTheme } from '../../hooks/useUiTheme'

export function ThemeToggle({ className = '' }) {
  const { mode, toggle } = useUiTheme()
  const isDark = mode === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      className={[
        'inline-flex h-10 min-w-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-2.5 text-stone-700 shadow-sm transition-colors duration-200',
        'hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600',
        'dark:border-stone-600 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700',
        className,
      ].join(' ')}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark ? (
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 3a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Zm5.657 2.343a1 1 0 0 1 0 1.414l-.707.707a1 1 0 1 1-1.414-1.414l.707-.707a1 1 0 0 1 1.414 0ZM21 11a1 1 0 1 1 0 2h-1a1 1 0 1 1 0-2h1Zm-2.293 7.243a1 1 0 0 1-1.414 0l-.707-.707a1 1 0 0 1 1.414-1.414l.707.707a1 1 0 0 1 0 1.414ZM12 18a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1Zm-6.657-2.343a1 1 0 0 1 0 1.414l-.707.707a1 1 0 1 1-1.414-1.414l.707-.707a1 1 0 0 1 1.414 0ZM6 13a1 1 0 1 1 0-2H5a1 1 0 1 1 0 2h1Zm-1.707-4.95a1 1 0 0 1 1.414 0l.707.707A1 1 0 0 1 6 10.172l-.707-.707a1 1 0 0 1 0-1.414ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z" />
        </svg>
      ) : (
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M21.752 15.002A9.718 9.718 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
        </svg>
      )}
      <span className="hidden text-xs font-medium sm:inline">
        {isDark ? 'Light' : 'Dark'}
      </span>
    </button>
  )
}
