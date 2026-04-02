import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-violet-600 text-white shadow-sm hover:bg-violet-700 active:bg-violet-800 disabled:opacity-50',
  secondary:
    'bg-white text-stone-800 ring-1 ring-stone-200/80 shadow-sm hover:bg-stone-50 active:bg-stone-100 disabled:opacity-50',
  ghost:
    'bg-transparent text-stone-700 hover:bg-stone-100/80 active:bg-stone-200/60 disabled:opacity-50',
  danger:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 disabled:opacity-50',
  subtle:
    'bg-stone-100 text-stone-800 hover:bg-stone-200/80 active:bg-stone-200 disabled:opacity-50',
}

const sizes = {
  sm: 'h-9 px-3 text-sm gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-11 px-5 text-[0.9375rem] gap-2 rounded-xl',
  icon: 'h-10 w-10 p-0 justify-center rounded-xl',
}

export const Button = forwardRef(function Button(
  {
    className = '',
    variant = 'primary',
    size = 'md',
    loading,
    disabled,
    children,
    type = 'button',
    to,
    target,
    rel,
    ...props
  },
  ref
) {
  const cls = [
    'inline-flex items-center justify-center font-medium transition-all duration-200',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600',
    'disabled:pointer-events-none',
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    (disabled || loading) && to ? 'pointer-events-none opacity-50' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content =
    loading && !to ? (
      <span className="inline-flex items-center gap-2">
        <span
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent opacity-80"
          aria-hidden
        />
        <span>{children}</span>
      </span>
    ) : (
      children
    )

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        target={target}
        rel={rel}
        className={cls}
        aria-disabled={disabled || loading ? true : undefined}
        {...props}
      >
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <span
              className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent opacity-80"
              aria-hidden
            />
            <span>{children}</span>
          </span>
        ) : (
          children
        )}
      </Link>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cls}
      {...props}
    >
      {content}
    </button>
  )
})
