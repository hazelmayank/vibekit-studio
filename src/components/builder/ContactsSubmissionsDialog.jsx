import { useEffect, useMemo, useState } from 'react'
import { listPageContacts } from '../../api/pages'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import { Spinner } from '../ui/Spinner'

function formatDate(d) {
  try {
    return new Date(d).toLocaleString()
  } catch {
    return String(d || '')
  }
}

export function ContactsSubmissionsDialog({
  open,
  onClose,
  pageId,
  pageSlug,
  initialCount,
  onCountChange,
}) {
  const [state, setState] = useState('idle') // idle | loading | ready | error
  const [error, setError] = useState('')
  const [submissions, setSubmissions] = useState([])

  const title = useMemo(() => {
    const suffix = pageSlug ? ` — /p/${pageSlug}` : ''
    return `Contact submissions${suffix}`
  }, [pageSlug])

  async function refresh() {
    if (!pageId) return
    setState('loading')
    setError('')
    try {
      const res = await listPageContacts(pageId, 50)
      const next = res.submissions || []
      setSubmissions(next)
      onCountChange?.(next.length)
      setState('ready')
    } catch (e) {
      setState('error')
      setError(e.message || 'Could not load submissions.')
      onCountChange?.(0)
    }
  }

  useEffect(() => {
    if (open) refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pageId])

  return (
    <Dialog open={open} onClose={onClose} title={title}>
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm text-stone-600 dark:text-stone-300">
          {state === 'loading' ? (
            <span className="inline-flex items-center gap-2">
              <Spinner className="size-5" /> Loading…
            </span>
          ) : (
            <span>
              {initialCount != null ? `${initialCount} message(s)` : `${submissions.length} message(s)`}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={refresh}
            disabled={!pageId || state === 'loading'}
          >
            Refresh
          </Button>
        </div>
      </div>

      {state === 'error' ? (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200">
          {error}
        </div>
      ) : null}

      {state !== 'error' && state !== 'loading' && submissions.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-stone-200/80 bg-stone-50/40 p-6 text-center dark:border-stone-800/80 dark:bg-stone-800/20">
          <p className="text-sm font-medium text-stone-900 dark:text-white">
            No submissions yet
          </p>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
            When visitors submit the contact form on your published page, they’ll show up here.
          </p>
        </div>
      ) : null}

      {submissions.length > 0 ? (
        <ul className="mt-5 space-y-3">
          {submissions.map((s) => (
            <li
              key={s._id || `${s.createdAt}-${s.email}`}
              className="rounded-2xl border border-stone-200/80 bg-white/70 p-4 shadow-sm transition hover:bg-white dark:border-stone-800/80 dark:bg-stone-900/40"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-stone-900 dark:text-white">
                    {s.name}
                  </div>
                  <div className="mt-1 truncate text-xs text-stone-500 dark:text-stone-400">
                    {s.email}
                  </div>
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400 sm:text-right">
                  {formatDate(s.createdAt)}
                </div>
              </div>

              <div className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-stone-700 dark:text-stone-200">
                {s.message}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </Dialog>
  )
}

