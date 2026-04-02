const styles = {
  draft: 'bg-amber-50 text-amber-900 ring-amber-200/80',
  published: 'bg-emerald-50 text-emerald-900 ring-emerald-200/80',
  neutral: 'bg-stone-100 text-stone-700 ring-stone-200/80',
}

export function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset',
        styles[variant] || styles.neutral,
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
