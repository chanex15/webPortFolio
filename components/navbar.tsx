'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { ThemeSwitch } from './theme'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
]

export function PageContent({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const previous = useRef(pathname)
  const main = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const from = links.findIndex(link => link.href === previous.current)
    const to = links.findIndex(link => link.href === pathname)
    previous.current = pathname
    if (from === to || from < 0 || to < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Follow the menu order while the sky and navigation stay anchored.
    const offset = Math.sign(to - from) * Math.min(56, window.innerWidth * .075)
    const entrance = main.current?.animate?.([
      { opacity: 0, transform: `translate3d(${offset}px, 12px, 0)` },
      { opacity: 1, transform: 'none' },
    ], { duration: 480, easing: 'cubic-bezier(.2,.75,.25,1)' })
    return () => entrance?.cancel()
  }, [pathname])

  return <main ref={main} className="relative z-10">{children}</main>
}

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  return (
    <header
      data-over-sky={pathname === '/' && !scrolled && !open ? '' : undefined}
      className={cn(
        'fixed inset-x-0 top-0 z-[500] transition-all duration-500',
        scrolled || open
          ? 'border-b border-border bg-[var(--nav-surface)] backdrop-blur-2xl'
          : 'border-b border-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 md:px-12">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-[#15082e] ring-1 ring-[#7C3AED]/40 transition-all duration-300 group-hover:ring-[#A855F7]/70">
            <Image
              src="/zircon-logo.png"
              alt="ZiRcoN logo"
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
              priority
            />
          </span>
          <span className="font-serif text-base italic tracking-wide text-gradient">
            Who is Zircon?
          </span>
        </Link>
        {/* Desktop */}
        <ul className="hidden items-center gap-6 min-[960px]:flex lg:gap-8">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative font-mono text-[0.75rem] uppercase tracking-[0.35em] transition-colors',
                    active
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gradient-to-r from-aurora to-aurora-blue motion-safe:transition-transform duration-300',
                      active ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="flex items-center gap-2.5">
          <ThemeSwitch />
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground min-[960px]:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {/* Mobile menu */}
      <div
        inert={!open}
        className={cn(
          'mobile-menu absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-[var(--nav-surface)] min-[960px]:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'block rounded-md px-3 py-3 font-mono text-xs uppercase tracking-[0.3em] transition-colors',
                    active
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {l.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </header>
  )
}
