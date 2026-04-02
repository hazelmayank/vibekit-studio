import { useContext } from 'react'
import { UiThemeContext } from '../context/ui-theme-context'

export function useUiTheme() {
  const ctx = useContext(UiThemeContext)
  if (!ctx) throw new Error('useUiTheme must be used within UiThemeProvider')
  return ctx
}
