import { useCallback, useEffect, useMemo, useState } from 'react'
import { logout as apiLogout } from '../api/auth'
import { listPages } from '../api/pages'
import { AuthContext } from './auth-context'

const USER_KEY = 'vibekit_user'

export function AuthProvider({ children }) {
  const [ready, setReady] = useState(false)
  const [authed, setAuthed] = useState(false)
  const [user, setUserState] = useState(null)

  const hydrateUserFromStorage = useCallback(() => {
    try {
      const raw = sessionStorage.getItem(USER_KEY)
      if (raw) setUserState(JSON.parse(raw))
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        await listPages()
        if (cancelled) return
        setAuthed(true)
        hydrateUserFromStorage()
      } catch (e) {
        if (e.status === 401) {
          sessionStorage.removeItem(USER_KEY)
          if (!cancelled) {
            setAuthed(false)
            setUserState(null)
          }
        }
      } finally {
        if (!cancelled) setReady(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [hydrateUserFromStorage])

  const setUser = useCallback((u) => {
    setUserState(u)
    if (u) sessionStorage.setItem(USER_KEY, JSON.stringify(u))
    else sessionStorage.removeItem(USER_KEY)
  }, [])

  const loginSession = useCallback(
    (u) => {
      setAuthed(true)
      setUser(u)
    },
    [setUser]
  )

  const logout = useCallback(async () => {
    try {
      await apiLogout()
    } catch {
      /* still clear local session */
    }
    sessionStorage.removeItem(USER_KEY)
    setUserState(null)
    setAuthed(false)
  }, [])

  const value = useMemo(
    () => ({
      ready,
      authed,
      user,
      setUser,
      loginSession,
      logout,
    }),
    [ready, authed, user, setUser, loginSession, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
