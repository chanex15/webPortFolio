'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useLayoutEffect, useRef } from 'react'
import { ProjectCard } from '@/components/project-card'
import type { Project, ProjectCategory } from '@/lib/portfolio-data'

type Filter = 'all' | ProjectCategory

const tabs: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'pure-code', label: 'Business' },
  { id: 'system-admin', label: 'System & Admin' },
  { id: 'sample', label: 'Sample' },
]
function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((project, index) => (
        <ProjectCard key={project.index} project={project} index={index} />
      ))}
    </div>
  )
}

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const trackParam = searchParams.get('track')
  const active: Filter = tabs.some((t) => t.id === trackParam)
    ? (trackParam as Filter)
    : 'all'

  const results = useRef<HTMLDivElement>(null)
  const previous = useRef(active)
  useLayoutEffect(() => {
    if (previous.current === active) return
    previous.current = active
    if (!results.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Animate only the first row. Leave the remaining cards to the scroll observer.
    const columns = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1
    const cards = Array.from(results.current.querySelectorAll('.project-card')).slice(0, columns)
    const animations = cards.map((card, index) => card.animate?.(
      [{ opacity: .45, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, delay: index * 40, easing: 'ease-out', fill: 'backwards' },
    ))
    return () => animations.forEach(animation => animation?.cancel())
  }, [active])

  function setActive(id: Filter) {
    if (active === id) return
    const params = new URLSearchParams(searchParams.toString())
    if (id === 'all') params.delete('track')
    else params.set('track', id)
    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  const work = projects.filter((project) =>
    active === 'all' ? project.category !== 'sample' : project.category === active,
  )
  const samples = projects.filter((project) => project.category === 'sample')

  return (
    <>
      {/* Sub-section tabs */}
      <div className="project-filters mb-10 flex flex-wrap gap-2.5">
        {tabs.map((tab) => {
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              aria-pressed={isActive}
              className={[
                'group inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.22em] transition-all',
                isActive
                  ? 'border-aurora/60 bg-aurora/15 text-aurora glow-teal'
                  : 'border-border bg-white/[0.025] text-muted-foreground hover:border-aurora/40 hover:text-foreground',
              ].join(' ')}
            >
              {tab.label}
              <span
                className={[
                  'rounded-full px-1.5 py-0.5 text-[0.7rem] leading-none',
                  isActive ? 'bg-aurora/25 text-aurora' : 'bg-white/[0.05] text-muted-foreground',
                ].join(' ')}
              >
                {tab.id === 'all' ? projects.length : projects.filter((p) => p.category === tab.id).length}
              </span>
            </button>
          )
        })}
      </div>
      <div ref={results}>
        {active !== 'sample' && <ProjectGrid items={work} />}
        {(active === 'all' || active === 'sample') && (
          <section aria-labelledby="sample-heading" className={active === 'all' ? 'mt-16 border-t border-border pt-12' : ''}>
            <h2 id="sample-heading" className="font-serif text-4xl text-gradient">Sample projects</h2>
            <p className="mb-8 mt-3 text-muted-foreground">
              I built these independent demos to explore layouts, interactions and different types of websites.
            </p>
            <ProjectGrid items={samples} />
          </section>
        )}
      </div>
    </>
  )
}
