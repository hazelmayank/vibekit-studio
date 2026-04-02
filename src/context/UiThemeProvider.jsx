import { useEffect, useMemo, useState } from 'react'
import { UiThemeContext } from './ui-theme-context'

const STORAGE_KEY = 'vibekit-ui-theme'

export function UiThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY)
      if (s === 'dark' || s === 'light') return s
    } catch {
      /* ignore */
    }
    return 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    if (mode === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    try {
      localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      /* ignore */
    }
  }, [mode])

  const toggle = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'))

  const value = useMemo(
    () => ({
      mode,
      setMode,
      toggle,
    }),
    [mode]
  )

  return (
    <UiThemeContext.Provider value={value}>{children}</UiThemeContext.Provider>
  )
}
