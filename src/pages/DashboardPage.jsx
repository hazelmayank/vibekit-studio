import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  createPage,
  duplicatePage,
  listPages,
} from '../api/pages'
import { useAuth } from '../hooks/useAuth'
import { THEME_KEYS, THEME_META } from '../data/themes'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card, CardBody } from '../components/ui/Card'
import { Select } from '../components/ui/Select'
import { Label } from '../components/ui/Label'
import { Input } from '../components/ui/Input'
import { Spinner } from '../components/ui/Spinner'
import { ThemeToggle } from '../components/ui/ThemeToggle'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [pages, setPages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [creating, setCreating] = useState(false)
  const [dupId, setDupId] = useState(null)
  const [showCreate, setShowCreate] = useState(false)
  const [newTitle, setNewTitle] = useState('My new page')
  const [newTheme, setNewTheme] = useState('minimal')

  const refresh = useCallback(async () => {
    setError('')
    const res = await listPages()
    setPages(res.pages || [])
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      try {
        await refresh()
      } catch (e) {
        if (!cancelled) setError(e.message || 'Could not load pages.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [refresh])

  async function handleCreate(e) {
    e.preventDefault()
    setCreating(true)
    setError('')
    try {
      const res = await createPage({
        title: newTitle.trim() || 'Untitled Page',
        themeKey: newTheme,
      })
      setShowCreate(false)
      setNewTitle('My new page')
      navigate(`/app/pages/${res.page._id}`)
    } catch (err) {
      setError(err.message || 'Could not create page.')
    } finally {
      setCreating(false)
    }
  }

  async function handleDuplicate(id) {
    setDupId(id)
    setError('')
    try {
      await duplicatePage(id)
      await refresh()
    } catch (err) {
      setError(err.message || 'Duplicate failed.')
    } finally {
      setDupId(null)
    }
  }

  return (
    <div className="min-h-dvh bg-gradient-to-b from-stone-50 to-stone-100/90 dark:from-stone-950 dark:to-stone-900/90">
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/90 backdrop-blur-md dark:border-stone-800/80 dark:bg-stone-900/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <Link
              to="/"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400"
            >
              VibeKit Studio
            </Link>
            <h1 className="mt-1 text-xl font-semibold text-stone-900 sm:text-2xl dark:text-white">
              Your pages
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <span className="hidden text-sm text-stone-600 dark:text-stone-400 sm:inline">
              {user?.email}
            </span>
            <Button variant="secondary" size="sm" onClick={() => logout()}>
              Log out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Draft and publish themed mini-sites. Open the builder to edit content
            and themes.
          </p>
          <Button variant="primary" onClick={() => setShowCreate(true)}>
            New page
          </Button>
        </div>

        {error ? (
          <p
            className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        {showCreate ? (
          <Card className="mt-6 border-violet-200/60 shadow-md dark:border-violet-800/40">
            <CardBody>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-stone-900 dark:text-white">
                    New page
                  </h2>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowCreate(false)}
                  >
                    Cancel
                  </Button>
                </div>
                <div>
                  <Label htmlFor="dash-title">Title</Label>
                  <Input
                    id="dash-title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="dash-theme">Starting theme</Label>
                  <Select
                    id="dash-theme"
                    value={newTheme}
                    onChange={(e) => setNewTheme(e.target.value)}
                    className="mt-1.5"
                  >
                    {THEME_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {THEME_META[key]?.label || key}
                      </option>
                    ))}
                  </Select>
                </div>
                <Button type="submit" loading={creating}>
                  Create & open builder
                </Button>
              </form>
            </CardBody>
          </Card>
        ) : null}

        {loading ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24">
            <Spinner className="size-10" />
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Loading your workspace…
            </p>
          </div>
        ) : pages.length === 0 ? (
          <Card className="mt-10 border-dashed border-stone-300 bg-white/60 dark:border-stone-600 dark:bg-stone-900/60">
            <CardBody className="py-16 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl dark:bg-violet-950 dark:text-violet-200">
                ✦
              </div>
              <h2 className="mt-6 text-lg font-semibold text-stone-900 dark:text-white">
                No pages yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-stone-600 dark:text-stone-400">
                Create your first themed mini-site. You will land in the builder with
                live preview, device frames, and one-click publish.
              </p>
              <Button
                className="mt-8"
                variant="primary"
                size="lg"
                onClick={() => setShowCreate(true)}
              >
                Create your first page
              </Button>
            </CardBody>
          </Card>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p) => (
              <li key={p._id}>
                <Card className="h-full transition-shadow duration-200 hover:shadow-md">
                  <CardBody className="flex h-full flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 font-semibold text-stone-900 dark:text-white">
                        {p.title}
                      </h3>
                      <Badge
                        variant={p.status === 'published' ? 'published' : 'draft'}
                      >
                        {p.status}
                      </Badge>
                    </div>
                    <p className="mt-2 font-mono text-xs text-stone-500 dark:text-stone-400">
                      /p/{p.slug}
                    </p>
                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                      Theme: {THEME_META[p.themeKey]?.label || p.themeKey}
                    </p>
                    {p.status === 'published' ? (
                      <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                        {p.viewCount ?? 0} views
                      </p>
                    ) : null}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link
                        to={`/app/pages/${p._id}`}
                        className="inline-flex h-9 items-center justify-center rounded-xl bg-violet-600 px-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                      >
                        Open builder
                      </Link>
                      {p.status === 'published' ? (
                        <Link
                          to={`/p/${p.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 items-center justify-center rounded-xl bg-white px-3 text-sm font-medium text-stone-800 shadow-sm ring-1 ring-stone-200/80 transition-all duration-200 hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:bg-stone-800 dark:text-stone-100 dark:ring-stone-600 dark:hover:bg-stone-700"
                        >
                          View live
                        </Link>
                      ) : null}
                      <Button
                        variant="ghost"
                        size="sm"
                        loading={dupId === p._id}
                        disabled={dupId !== null && dupId !== p._id}
                        onClick={() => handleDuplicate(p._id)}
                      >
                        Duplicate
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
