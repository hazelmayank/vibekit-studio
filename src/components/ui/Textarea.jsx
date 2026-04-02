import { forwardRef } from 'react'

export const Textarea = forwardRef(function Textarea(
  { className = '', error, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      className={[
        'w-full min-h-[120px] resize-y rounded-xl border bg-white px-3.5 py-2.5 text-stone-900 shadow-sm transition-colors duration-200',
        'placeholder:text-stone-400',
        'focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none',
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/70'
          : 'border-stone-200 hover:border-stone-300 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-100 dark:placeholder:text-stone-500 dark:hover:border-stone-500',
        className,
      ].join(' ')}
      aria-invalid={error ? true : undefined}
      {...props}
    />
  )
})
