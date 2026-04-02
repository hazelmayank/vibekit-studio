export function Label({ className = '', children, ...props }) {
  return (
    <label
      className={[
        'mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-200',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </label>
  )
}
