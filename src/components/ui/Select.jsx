import { forwardRef } from 'react'

export const Select = forwardRef(function Select(
  { className = '', error, children, ...props },
  ref
) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={[
          'w-full min-h-11 appearance-none rounded-xl border bg-white px-3.5 py-2 pr-10 text-stone-900 shadow-sm transition-colors duration-200',
          'focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none',
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/70'
            : 'border-stone-200 hover:border-stone-300 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-100 dark:hover:border-stone-500',
          className,
        ].join(' ')}
        aria-invalid={error ? true : undefined}
        {...props}
      >
        {children}
      </select>
      <span
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500"
        aria-hidden
      >
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </span>
    </div>
  )
})
