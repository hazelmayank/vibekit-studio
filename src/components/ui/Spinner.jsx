export function Spinner({ className = 'size-8' }) {
  return (
    <div
      className={[
        'animate-spin rounded-full border-2 border-violet-200 border-t-violet-600',
        className,
      ].join(' ')}
      role="status"
      aria-label="Loading"
    />
  )
}
