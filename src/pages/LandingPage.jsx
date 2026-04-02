import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { ThemeShowcaseCard } from '../components/landing/ThemeShowcaseCard'
import { Button } from '../components/ui/Button'
import { ThemeToggle } from '../components/ui/ThemeToggle'

const steps = [
  {
    title: 'Pick a vibe',
    body: 'Six curated theme systems with typography, surfaces, and motion baked in.',
  },
  {
    title: 'Shape your story',
    body: 'Hero, features, gallery, and contact — reordered and edited in one calm editor.',
  },
  {
    title: 'Publish in seconds',
    body: 'A clean public URL, view analytics, and contact capture when you are ready.',
  },
]

export default function LandingPage() {
  const { ready, authed } = useAuth()

  const ctaTo = ready && authed ? '/app' : '/signup'
  const ctaLabel = ready && authed ? 'Open dashboard' : 'Create your first page'

  return (
    <div className="min-h-dvh bg-stone-50 text-stone-900 transition-colors duration-200 dark:bg-stone-950 dark:text-stone-100">
      <header className="border-b border-stone-200/80 bg-white/80 backdrop-blur-md dark:border-stone-800/80 dark:bg-stone-900/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-sm font-bold text-white shadow-md shadow-violet-500/25">
              V
            </span>
            <span className="text-sm font-semibold tracking-tight">
              VibeKit Studio
            </span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            {ready && authed ? (
              <Button variant="ghost" size="sm" to="/app">
                Dashboard
              </Button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden min-h-10 items-center rounded-xl px-3 text-sm font-medium text-stone-600 transition hover:text-stone-900 sm:inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:text-stone-300 dark:hover:text-white"
                >
                  Log in
                </Link>
                <Button variant="primary" size="sm" to="/signup">
                  Sign up
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-stone-200/60 bg-white dark:border-stone-800/60 dark:bg-stone-950">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.55] animate-vk-softPulse"
            aria-hidden
            style={{
              background:
                'radial-gradient(ellipse 100% 80% at 50% -30%, rgb(196 181 253 / 0.5), transparent), radial-gradient(ellipse 60% 50% at 100% 0%, rgb(251 207 232 / 0.45), transparent)',
            }}
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
            <p
              className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-violet-700 animate-vk-fadeUp"
              style={{ animationDelay: '60ms' }}
            >
              Mini-site builder
            </p>
            <h1
              className="mx-auto mt-5 max-w-4xl text-center text-4xl font-semibold leading-[1.08] tracking-tight text-balance text-stone-950 sm:text-5xl lg:text-6xl dark:text-white animate-vk-fadeUp"
              style={{ animationDelay: '120ms' }}
            >
              Generate a theme.{' '}
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-rose-500 bg-clip-text text-transparent">
                Build a mini-site.
              </span>{' '}
              Publish it.
            </h1>
            <p
              className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-stone-600 text-pretty sm:text-xl dark:text-stone-400 animate-vk-fadeUp"
              style={{ animationDelay: '180ms' }}
            >
              VibeKit Studio is a focused page builder for founders, creatives, and
              small teams who want a polished web presence without wrestling a CMS.
            </p>
            <div
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 animate-vk-fadeUp"
              style={{ animationDelay: '240ms' }}
            >
              <Button
                variant="primary"
                size="lg"
                className="min-w-[200px] shadow-lg shadow-violet-500/25"
                to={ctaTo}
              >
                {ctaLabel}
              </Button>
              <Button variant="secondary" size="lg" className="min-w-[200px]" to="/login">
                I already have an account
              </Button>
            </div>
            <p
              className="mt-6 text-center text-xs text-stone-500 dark:text-stone-500 animate-vk-fadeUp"
              style={{ animationDelay: '300ms' }}
            >
              Cookie-based auth · Live preview · Device frames · Contact forms on publish
            </p>
          </div>
        </section>

        <div
          className="my-10 h-px w-full bg-gradient-to-r from-transparent via-stone-200 to-transparent dark:hidden"
          aria-hidden
        />

        <section className="border-b border-stone-200/60 bg-stone-50 py-16 lg:py-20 dark:border-stone-800/60 dark:bg-stone-900/40">
          <div className="mx-auto max-w-6xl px-4 lg:px-8">
            <h2
              className="text-center text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl dark:text-white animate-vk-fadeUp"
              style={{ animationDelay: '60ms' }}
            >
              Theme systems that feel designed, not downloaded
            </h2>
            <p
              className="mx-auto mt-3 max-w-2xl text-center text-stone-600 dark:text-stone-400 animate-vk-fadeUp"
              style={{ animationDelay: '120ms' }}
            >
              Every theme shares the same layout rules in the builder and on the public
              URL — what you preview is what visitors get.
            </p>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              <div className="animate-vk-fadeUp" style={{ animationDelay: '160ms' }}>
                <ThemeShowcaseCard
                  themeKey="minimal"
                  title="Minimal / Editorial"
                  description="Serif headlines, soft shadows, and restrained monochrome for timeless landing pages."
                />
              </div>
              <div className="animate-vk-fadeUp" style={{ animationDelay: '260ms' }}>
                <ThemeShowcaseCard
                  themeKey="neo-brutal"
                  title="Neo-brutal"
                  description="Hard edges, loud borders, and confident typography that reads instantly."
                />
              </div>
              <div className="animate-vk-fadeUp" style={{ animationDelay: '360ms' }}>
                <ThemeShowcaseCard
                  themeKey="pastel-soft"
                  title="Pastel / Soft"
                  description="Rounded surfaces, gentle contrast, and friendly type for calm products."
                />
              </div>
            </div>
            <p
              className="mt-8 text-center text-sm text-stone-500 dark:text-stone-500 animate-vk-fadeUp"
              style={{ animationDelay: '480ms' }}
            >
              Plus neo-brutal, pastel soft, and retro pixel — six vibes in total.
            </p>
          </div>
        </section>

        <div
          className="my-10 h-px w-full bg-gradient-to-r from-transparent via-stone-200 to-transparent dark:hidden"
          aria-hidden
        />

        <section className="bg-white py-16 lg:py-20 dark:bg-stone-950">
          <div className="mx-auto max-w-6xl px-4 lg:px-8">
            <h2
              className="text-center text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl dark:text-white animate-vk-fadeUp"
              style={{ animationDelay: '60ms' }}
            >
              A calm flow from blank canvas to live URL
            </h2>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <div
                    className="flex h-full flex-col rounded-2xl border border-stone-200/90 bg-stone-50/50 p-6 shadow-sm transition hover:border-violet-200/80 hover:shadow-md dark:border-stone-700/90 dark:bg-stone-900/50 dark:hover:border-violet-700/50 animate-vk-fadeUp"
                    style={{ animationDelay: `${160 + i * 120}ms` }}
                  >
                    <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-stone-900 dark:text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div
          className="my-10 h-px w-full bg-gradient-to-r from-transparent via-stone-200 to-transparent dark:hidden"
          aria-hidden
        />

        <section className="border-t border-stone-200/60 bg-white py-16 text-stone-900 lg:py-20 dark:bg-gradient-to-b dark:from-stone-950 dark:to-violet-950 dark:text-white">
          <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
            <h2
              className="text-2xl font-semibold tracking-tight sm:text-3xl dark:text-white animate-vk-fadeUp"
              style={{ animationDelay: '60ms' }}
            >
              Ready when you are
            </h2>
            <p
              className="mt-4 text-stone-600 dark:text-stone-200/90 animate-vk-fadeUp"
              style={{ animationDelay: '120ms' }}
            >
              Ship a credible mini-site for your next launch, portfolio drop, or waitlist
              — without touching deployment configs mid-flow.
            </p>
            <Button
              variant="secondary"
              size="lg"
              className="mt-8 border-0 bg-white text-stone-900 hover:bg-stone-100 dark:!bg-violet-500/15 dark:!text-violet-200 dark:!hover:bg-violet-500/25 dark:!ring-violet-500/35 dark:!ring-1 animate-vk-fadeUp"
              style={{ animationDelay: '180ms' }}
              to={ctaTo}
            >
              {ctaLabel}
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white py-8 text-center text-xs text-stone-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-500">
        <p>© {new Date().getFullYear()} VibeKit Studio · Assessment demo product</p>
      </footer>
    </div>
  )
}
