import { getThemeCssVars } from '../../data/themes'

/**
 * Wraps themed mini-site preview; same shell for builder + public.
 */
export function PreviewShell({ themeKey, className = '', children, ...props }) {
  const vars = getThemeCssVars(themeKey || 'minimal')
  return (
    <div
      className={['@container min-h-full w-full', className].join(' ')}
      style={vars}
      {...props}
    >
      {children}
    </div>
  )
}
