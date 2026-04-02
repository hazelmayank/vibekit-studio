import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { signup } from '../api/auth'
import { useAuth } from '../hooks/useAuth'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Label } from '../components/ui/Label'
import { Card, CardBody } from '../components/ui/Card'
import { ThemeToggle } from '../components/ui/ThemeToggle'

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

export default function SignupPage() {
  const navigate = useNavigate()
  const { ready, authed, loginSession } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  if (ready && authed) {
    return <Navigate to="/app" replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const next = {}
    if (!email.trim()) next.email = 'Email is required'
    else if (!isEmail(email)) next.email = 'Enter a valid email'
    if (!password) next.password = 'Password is required'
    else if (password.length < 6)
      next.password = 'Use at least 6 characters'
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    setErrors({})
    try {
      const res = await signup(email.trim(), password)
      loginSession(res.user)
      navigate('/app', { replace: true })
    } catch (err) {
      if (err.status === 409) {
        setErrors({ form: 'An account with this email already exists.' })
      } else {
        setErrors({
          form: err.message || 'Could not create account. Try again.',
        })
      }
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-1.5 border-stone-300 !bg-white !text-stone-900 placeholder:text-stone-400 shadow-sm focus:border-violet-500 focus:ring-violet-500/20 dark:!border-stone-600 dark:!bg-stone-950 dark:!text-stone-50 dark:placeholder:!text-stone-500'

  return (
    <div className="relative min-h-dvh bg-stone-50 dark:bg-stone-950">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-25"
        aria-hidden
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgb(99 102 241 / 0.35), transparent), radial-gradient(ellipse 50% 50% at 0% 100%, rgb(52 211 153 / 0.2), transparent)',
        }}
      />
      <div className="absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>
      <div className="relative mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-4 py-12 sm:px-6">
        <Link
          to="/"
          className="mb-8 inline-flex w-fit text-sm font-medium text-stone-600 transition hover:text-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:text-stone-400 dark:hover:text-violet-300"
        >
          ← Back
        </Link>
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-700 dark:text-violet-400">
            VibeKit Studio
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl dark:text-white">
            Create your account
          </h1>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Start building themed mini-sites in minutes.
          </p>
        </div>

        <Card className="border-stone-200/90 bg-white shadow-xl shadow-stone-200/40 dark:border-stone-700 dark:bg-stone-900 dark:shadow-black/40">
          <CardBody className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {errors.form ? (
                <p
                  className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-200"
                  role="alert"
                >
                  {errors.form}
                </p>
              ) : null}
              <div>
                <Label htmlFor="signup-email" className="text-stone-800 dark:text-stone-200">
                  Email
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={!!errors.email}
                  className={inputClass}
                />
                {errors.email ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                ) : null}
              </div>
              <div>
                <Label htmlFor="signup-password" className="text-stone-800 dark:text-stone-200">
                  Password
                </Label>
                <Input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={!!errors.password}
                  className={inputClass}
                />
                {errors.password ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.password}</p>
                ) : (
                  <p className="mt-1 text-xs text-stone-500 dark:text-stone-500">
                    At least 6 characters.
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full" loading={loading} size="lg">
                Sign up
              </Button>
            </form>
            <p className="mt-6 text-center text-sm text-stone-600 dark:text-stone-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-violet-700 hover:text-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:text-violet-400 dark:hover:text-violet-300"
              >
                Sign in
              </Link>
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
