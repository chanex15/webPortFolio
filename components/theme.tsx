'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { MoonStar, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'
const ThemeContext = createContext<{
  theme: Theme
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
  const [theme, setTheme] = useState<Theme>('dark')

  function toggle(button: HTMLButtonElement) {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    const change = () => {
      applyTheme(next)
      flushSync(() => setTheme(next))
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change()
      return
    }
    if (!document.startViewTransition) {
      change()
      const sky = document.querySelector(next === 'dark' ? '.night-sky' : '.day-sky')
      sky?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' })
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
