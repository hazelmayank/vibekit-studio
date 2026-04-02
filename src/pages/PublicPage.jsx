import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPublicPageBySlug, recordPageView, submitContact } from '../api/public'
import { PagePreview } from '../components/preview/PagePreview'
import { Spinner } from '../components/ui/Spinner'

export default function PublicPage() {
  const { slug } = useParams()
  const [page, setPage] = useState(null)
  const [status, setStatus] = useState(!slug ? 'error' : 'loading')

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    ;(async () => {
      setStatus('loading')
      try {
        const { page: p } = await getPublicPageBySlug(slug)
        if (cancelled) return
        setPage(p)
        setStatus('ready')
        try {
          const seenKey = `vibekit_view_${slug}`
          if (!sessionStorage.getItem(seenKey)) {
            sessionStorage.setItem(seenKey, '1')
            await recordPageView(slug)
          }
        } catch {
          /* non-blocking */
        }
      } catch {
        if (!cancelled) {
          setPage(null)
          setStatus('error')
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [slug])

  if (status === 'loading') {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-stone-100">
        <Spinner className="size-10" />
      </div>
    )
  }

  if (status === 'error' || !page) {
    return (
      <div
        className="flex min-h-dvh flex-col items-center justify-center bg-stone-950 px-6 text-center text-stone-100"
        role="alert"
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
          VibeKit Studio
        </p>
        <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">Page unavailable</h1>
        <p className="mt-3 max-w-md text-stone-400">
          This page is not published or the link may be incorrect.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-semibold text-stone-900 transition hover:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Go home
        </a>
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-[var(--vk-bg,theme(colors.stone.100))]">
      <PagePreview
        page={page}
        themeKey={page.themeKey}
        contactDisabled={false}
        onContactSubmit={(data) => submitContact(page.slug, data)}
      />
      <footer className="border-t border-stone-200/80 bg-white/90 py-6 text-center text-xs text-stone-500 backdrop-blur-sm">
        Built with{' '}
        <a href="/" className="font-medium text-violet-600 hover:underline">
          VibeKit Studio
        </a>
      </footer>
    </div>
  )
}
