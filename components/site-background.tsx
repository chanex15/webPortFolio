'use client'

import Galaxy from './galaxy'
import { useCallback, useEffect, useState } from 'react'
import { useTheme } from './theme'

function canRenderGalaxy() {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return !device.connection?.saveData &&
    (device.deviceMemory ?? 8) > 2 &&
    (navigator.hardwareConcurrency || 8) > 2
}

function NightSky() {
  const { theme } = useTheme()
  const [mode, setMode] = useState<'still' | 'webgl' | 'css'>('still')
  const fallback = useCallback(() => setMode('css'), [])
  useEffect(() => {
    if (theme !== 'dark') return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      if (motion.matches) setMode('still')
      else setMode(canRenderGalaxy() ? 'webgl' : 'css')
    }
    update()
    motion.addEventListener('change', update)
    return () => motion.removeEventListener('change', update)
  }, [theme])
  return (
    <div className="night-sky" data-motion={mode}>
      <div className="deep-field" />
      {theme === 'dark' && mode === 'webgl' && <Galaxy fallback={fallback} />}
      {theme === 'dark' && mode === 'css' && <div className="stardust" />}
    </div>
  )
}

export function SiteBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <NightSky />
      <div className="day-sky">
        <div className="cloudscape" />
        <div className="cloud-bank cloud-bank-left" />
        <div className="cloud-bank cloud-bank-right" />
      </div>
    </div>
  )
}
