'use client'

import { useEffect, useRef, type ReactNode } from 'react'

// Keep server-rendered content visible even if scripts are slow to load.
const belowFold = new WeakSet<Element>()
let observer: IntersectionObserver | undefined

export function Reveal({
  as: Tag = 'div',
  children,
  delay = 0,
  className,
}: {
  as?: 'article' | 'div'
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element || !window.IntersectionObserver || !element.animate) return
    observer ??= new IntersectionObserver((entries, current) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) {
          belowFold.add(target)
          continue
        }
        current.unobserve(target)
        if (!belowFold.has(target) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) continue
        target.animate(
          [{ opacity: .45, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
          { duration: 420, delay: Number(target.getAttribute('data-delay')), easing: 'ease-out', fill: 'backwards' },
        )
      }
    }, { rootMargin: '80px 0px' })
    observer.observe(element)
    return () => observer?.unobserve(element)
  }, [])

  return <Tag ref={ref} data-delay={delay * 1000} className={className}>{children}</Tag>
}
