export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={[
        'rounded-2xl border border-stone-200/80 bg-white/90 shadow-sm shadow-stone-200/40 backdrop-blur-sm dark:border-stone-700/80 dark:bg-stone-900/90 dark:shadow-black/20',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className = '', children }) {
  return <div className={['border-b border-stone-100 px-5 py-4', className].join(' ')}>{children}</div>
}

export function CardBody({ className = '', children }) {
  return <div className={['p-5', className].join(' ')}>{children}</div>
}
