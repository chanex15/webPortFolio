'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { MoonStar, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'
const ThemeContext = createContext<{
  theme: Theme | null
  toggle: (button: HTMLButtonElement) => void
} | null>(null)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('Missing ThemeProvider')
  return context
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#000005' : '#1c172e')
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Keep the server and first client render identical. CSS already has the
  // right palette from the small pre-paint script in the root layout.
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const sync = () => {
      let saved: string | null = null
      try { saved = localStorage.getItem('zircon-theme') } catch { /* private browsing */ }
      const next = saved === 'light' ? 'light' : 'dark'
      applyTheme(next)
      setTheme(next)
    }
    const onStorage = (event: StorageEvent) => {
      if (!event.key || event.key === 'zircon-theme') sync()
    }
    sync()
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  function toggle(button: HTMLButtonElement) {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    const change = () => {
      try { localStorage.setItem('zircon-theme', next) } catch { /* use in-memory state */ }
      applyTheme(next)
      flushSync(() => setTheme(next))
    }
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change()
      return
    }

    const rect = button.getBoundingClientRect()
    const root = document.documentElement
    root.style.setProperty('--switch-x', `${rect.left + rect.width / 2}px`)
    root.style.setProperty('--switch-y', `${rect.top + rect.height / 2}px`)
    document.startViewTransition(change)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function ThemeSwitch() {
  const { theme, toggle } = useTheme()
  return (
    <button
      type="button"
      className="theme-switch"
      role="switch"
      aria-label="Dark mode"
      aria-checked={theme === 'dark'}
      title={theme === 'dark' ? 'Switch to the twilight clouds' : 'Switch to the galaxy'}
      onClick={(event) => toggle(event.currentTarget)}
    >
      <Sun size={17} aria-hidden />
      <MoonStar size={16} aria-hidden />
    </button>
  )
}
