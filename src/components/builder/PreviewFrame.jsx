/** @typedef {'desktop' | 'tablet' | 'mobile'} PreviewDevice */

const FRAME_WIDTH = {
  desktop: 1200,
  tablet: 768,
  mobile: 375,
}

/**
 * @param {object} props
 * @param {PreviewDevice} props.device
 * @param {import('react').ReactNode} props.children
 */
export function PreviewFrame({ device, children }) {
  const w = FRAME_WIDTH[device] ?? FRAME_WIDTH.desktop

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-gradient-to-b from-stone-100/90 to-stone-200/50 shadow-inner dark:border-stone-700/90 dark:from-stone-900/90 dark:to-stone-950/50">
      <div className="flex items-center gap-2 border-b border-stone-200/80 bg-white/80 px-3 py-2.5 backdrop-blur-sm sm:px-4 dark:border-stone-700/80 dark:bg-stone-900/80">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-red-400/90" />
          <span className="size-2.5 rounded-full bg-amber-400/90" />
          <span className="size-2.5 rounded-full bg-emerald-400/90" />
        </span>
        <span className="ml-2 truncate text-xs font-medium text-stone-500 dark:text-stone-400">
          Live preview · {device === 'desktop' ? 'Desktop' : device === 'tablet' ? 'Tablet' : 'Mobile'}{' '}
          ({w}px)
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-x-auto overflow-y-auto p-3 sm:p-4 md:p-5">
        <div
          className="mx-auto min-h-[min(70vh,640px)] w-full max-w-full overflow-hidden rounded-xl border border-stone-300/80 bg-white shadow-lg transition-[width] duration-300 ease-out dark:border-stone-600/80 dark:bg-stone-900"
          style={{ width: `${w}px`, maxWidth: '100%' }}
        >
          <div className="h-full overflow-y-auto overflow-x-hidden">{children}</div>
        </div>
      </div>
    </div>
  )
}

export function DeviceToggle({ value, onChange, className = '' }) {
  /** @type {{ id: PreviewDevice, label: string }[]} */
  const opts = [
    { id: 'desktop', label: 'Desktop' },
    { id: 'tablet', label: 'Tablet' },
    { id: 'mobile', label: 'Mobile' },
  ]

  return (
    <div
      className={[
        'inline-flex rounded-xl border border-stone-200 bg-stone-100/80 p-1 shadow-sm dark:border-stone-600 dark:bg-stone-800/80',
        className,
      ].join(' ')}
      role="group"
      aria-label="Preview device"
    >
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          className={[
            'min-h-10 min-w-[4.5rem] rounded-lg px-3 text-sm font-medium transition-all duration-200',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600',
            value === o.id
              ? 'bg-white text-stone-900 shadow-sm ring-1 ring-stone-200/80 dark:bg-stone-700 dark:text-white dark:ring-stone-600'
              : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white',
          ].join(' ')}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
