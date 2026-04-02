import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getPage, publishPage, unpublishPage, updatePage } from '../api/pages'
import { submitContact } from '../api/public'
import { DeviceToggle, PreviewFrame } from '../components/builder/PreviewFrame'
import { PageEditorPanels } from '../components/builder/PageEditorPanels'
import { ThemePicker } from '../components/builder/ThemePicker'
import { PagePreview } from '../components/preview/PagePreview'
import { ContactsSubmissionsDialog } from '../components/builder/ContactsSubmissionsDialog'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Spinner } from '../components/ui/Spinner'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import {
  clonePageState,
  isPageStateEqual,
  toUpdatePayload,
} from '../utils/pageState'
import { isValidSlugFormat, slugifyInput } from '../utils/slug'

export default function BuilderPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [device, setDevice] = useState(
    /** @type {'desktop' | 'tablet' | 'mobile'} */ ('desktop')
  )
  const [draft, setDraft] = useState(null)
  const [baseline, setBaseline] = useState(null)
  const [loadState, setLoadState] = useState('loading')
  const [saveState, setSaveState] = useState('idle')
  const [saveError, setSaveError] = useState('')
  const [publishBusy, setPublishBusy] = useState(false)
  const [contactsOpen, setContactsOpen] = useState(false)
  const [contactsCount, setContactsCount] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      if (!id) {
        setLoadState('error')
        return
      }
      setLoadState('loading')
      try {
        const res = await getPage(id)
        if (cancelled) return
        const c = clonePageState(res.page)
        setDraft(c)
        setBaseline(JSON.parse(JSON.stringify(c)))
        setLoadState('ready')
      } catch {
        if (!cancelled) setLoadState('error')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  const dirty =
    draft && baseline ? !isPageStateEqual(draft, baseline) : false

  async function handleSave() {
    if (!draft) return
    setSaveState('saving')
    setSaveError('')
    const slugClean = slugifyInput(draft.slug)
    if (slugClean !== draft.slug) {
      setDraft((d) => ({ ...d, slug: slugClean }))
    }
    if (!isValidSlugFormat(slugClean)) {
      setSaveState('error')
      setSaveError('Use a valid slug: lowercase letters, numbers, and single hyphens.')
      return
    }
    try {
      const payload = toUpdatePayload({ ...draft, slug: slugClean })
      const res = await updatePage(payload)
      const next = clonePageState(res.page)
      setDraft(next)
      setBaseline(JSON.parse(JSON.stringify(next)))
      setSaveState('saved')
      window.setTimeout(() => {
        setSaveState((s) => (s === 'saved' ? 'idle' : s))
      }, 2200)
    } catch (e) {
      setSaveState('error')
      if (e.status === 409) {
        setSaveError('That slug is already taken. Try another.')
      } else if (e.status === 400) {
        setSaveError(e.message || 'Invalid data.')
      } else {
        setSaveError(e.message || 'Could not save.')
      }
    }
  }

  async function handlePublish() {
    if (!draft || publishBusy) return
    setPublishBusy(true)
    setSaveError('')
    try {
      let pageId = draft._id
      if (dirty) {
        const slugClean = slugifyInput(draft.slug)
        if (!isValidSlugFormat(slugClean)) {
          setSaveError(
            'Use a valid slug before publishing: lowercase letters, numbers, and hyphens.'
          )
          return
        }
        setSaveState('saving')
        const upd = await updatePage(toUpdatePayload({ ...draft, slug: slugClean }))
        const saved = clonePageState(upd.page)
        setDraft(saved)
        setBaseline(JSON.parse(JSON.stringify(saved)))
        setSaveState('idle')
        pageId = saved._id
      }
      const res = await publishPage(pageId)
      const next = clonePageState(res.page)
      setDraft(next)
      setBaseline(JSON.parse(JSON.stringify(next)))
    } catch (e) {
      setSaveState('error')
      setSaveError(e.message || 'Publish failed.')
    } finally {
      setPublishBusy(false)
    }
  }

  async function handleUnpublish() {
    if (!draft || publishBusy) return
    setPublishBusy(true)
    try {
      const res = await unpublishPage(draft._id)
      const next = clonePageState(res.page)
      setDraft(next)
      setBaseline(JSON.parse(JSON.stringify(next)))
    } catch (e) {
      setSaveError(e.message || 'Unpublish failed.')
    } finally {
      setPublishBusy(false)
    }
  }

  if (loadState === 'loading' || loadState === 'idle') {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-stone-50 dark:bg-stone-950">
        <Spinner className="size-10" />
        <p className="text-sm text-stone-600 dark:text-stone-400">Loading editor…</p>
      </div>
    )
  }

  if (loadState === 'error' || !draft) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center dark:bg-stone-950">
        <h1 className="text-xl font-semibold text-stone-900 dark:text-white">Page not found</h1>
        <p className="mt-2 text-stone-600 dark:text-stone-400">
          We could not load this page, or you may not have access.
        </p>
        <Button className="mt-6" variant="primary" onClick={() => navigate('/app')}>
          Back to dashboard
        </Button>
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-stone-100/80 dark:bg-stone-950">
      <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-white/95 shadow-sm backdrop-blur-md dark:border-stone-800/90 dark:bg-stone-900/95">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-3 py-3 sm:px-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-6">
          <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <Link
              to="/app"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-stone-600 transition-colors hover:text-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:text-stone-300 dark:hover:text-violet-400"
            >
              <span aria-hidden>←</span> Dashboard
            </Link>
            <div className="hidden h-6 w-px bg-stone-200 dark:bg-stone-700 sm:block" aria-hidden />
            <div className="min-w-0 flex-1">
              <label htmlFor="builder-title" className="sr-only">
                Page title
              </label>
              <Input
                id="builder-title"
                value={draft.title}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, title: e.target.value }))
                }
                className="!h-10 border-transparent bg-stone-50/80 text-base font-semibold text-stone-900 shadow-none ring-0 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 sm:text-lg dark:border-stone-600 dark:bg-stone-800/80 dark:text-white dark:placeholder:text-stone-500"
                placeholder="Page title"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            <ThemeToggle />
            {draft.status === 'published' ? (
              <Badge variant="published">Published</Badge>
            ) : (
              <Badge variant="draft">Draft</Badge>
            )}
            {draft.status === 'published' && draft.viewCount != null ? (
              <span className="text-xs text-stone-500 dark:text-stone-400">
                {draft.viewCount} views
              </span>
            ) : null}

            <span
              className="hidden sm:inline text-xs text-stone-400 dark:text-stone-500"
              aria-live="polite"
            >
              {saveState === 'saving' && 'Saving…'}
              {saveState === 'saved' && 'Saved'}
              {saveState === 'error' && saveError ? (
                <span className="text-red-600 dark:text-red-400">{saveError}</span>
              ) : null}
              {saveState === 'idle' && dirty && 'Unsaved changes'}
              {saveState === 'idle' && !dirty && 'All changes saved'}
            </span>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleSave}
              disabled={saveState === 'saving' || !dirty}
              loading={saveState === 'saving'}
            >
              Save
            </Button>

            {draft.status === 'published' ? (
              <Button
                variant="subtle"
                size="sm"
                onClick={handleUnpublish}
                disabled={publishBusy}
                loading={publishBusy}
              >
                Unpublish
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={handlePublish}
                disabled={publishBusy}
                loading={publishBusy}
              >
                Publish
              </Button>
            )}

            {draft.status === 'published' ? (
              <Link
                to={`/p/${draft.slug}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-xl bg-white px-3 text-sm font-medium text-stone-800 shadow-sm ring-1 ring-stone-200/80 transition-all duration-200 hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:bg-stone-800 dark:text-stone-100 dark:ring-stone-600 dark:hover:bg-stone-700"
              >
                Open live
              </Link>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 border-t border-stone-100 bg-white/80 px-3 py-2.5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:px-4 lg:px-6 dark:border-stone-800 dark:bg-stone-900/80">
        <DeviceToggle value={device} onChange={setDevice} />
        <ThemePicker
          value={draft.themeKey}
          onChange={(themeKey) => setDraft((d) => ({ ...d, themeKey }))}
        />
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setContactsOpen(true)}
          disabled={!draft}
          className="sm:ml-2 dark:!bg-stone-800 dark:!text-stone-100 dark:!ring-stone-600 dark:hover:!bg-stone-700"
        >
          Contacts
          {contactsCount != null && contactsCount > 0
            ? ` (${contactsCount})`
            : null}
        </Button>
      </div>

      {saveState === 'error' && saveError ? (
        <div className="mx-auto w-full max-w-[1600px] px-3 pt-3 sm:px-4 lg:px-6 sm:hidden">
          <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
            {saveError}
          </p>
        </div>
      ) : null}

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-4 px-3 py-4 sm:px-4 lg:flex-row lg:gap-5 lg:px-6 lg:py-5">
        <aside className="order-2 w-full shrink-0 lg:order-1 lg:w-[min(100%,420px)] lg:max-w-[420px]">
          <div className="max-h-[none] overflow-visible lg:max-h-[calc(100dvh-8.5rem)] lg:overflow-y-auto lg:pr-1">
            <PageEditorPanels draft={draft} setDraft={setDraft} />
          </div>
        </aside>

        <main className="order-1 min-h-[420px] flex-1 min-h-0 lg:order-2 lg:min-h-[calc(100dvh-8rem)]">
          <PreviewFrame device={device}>
            <PagePreview
              page={draft}
              themeKey={draft.themeKey}
              contactDisabled={draft.status !== 'published'}
              contactDisabledMessage="Publish your page to let visitors send messages from this form."
              onContactSubmit={async (data) => {
                await submitContact(draft.slug, data)
              }}
            />
          </PreviewFrame>
        </main>
      </div>

      <ContactsSubmissionsDialog
        open={contactsOpen}
        onClose={() => setContactsOpen(false)}
        pageId={draft?._id}
        pageSlug={draft?.slug}
        initialCount={contactsCount}
        onCountChange={setContactsCount}
      />
    </div>
  )
}
