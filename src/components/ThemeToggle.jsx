import { useEffect, useState } from 'react'
import { useTheme } from '../hooks/useTheme.jsx'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <button
      onClick={toggle}
      className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 ${isDark ? 'border border-white/15 text-gray-200 hover:bg-white/10' : 'border border-slate-300 text-slate-700 hover:bg-slate-100'}`}
      aria-label="Toggle dark mode"
    >
      {mounted && theme === 'dark' ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="12" r="4" fill="currentColor"/>
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
        </svg>
      )}
      <span className="hidden sm:inline">{mounted && theme === 'dark' ? 'Dark' : 'Light'}</span>
    </button>
  )
}
