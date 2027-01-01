'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { profile, roleTags } from '@/lib/portfolio-data'
import { ArrowRight, Mail } from 'lucide-react'

function TiltCard() {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * 16}deg) rotateX(${-py * 16}deg) scale(1.04)`
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={(event) => { event.currentTarget.style.transform = '' }}
      className="relative flex flex-col items-center"
      style={{ transition: 'transform 0.25s ease-out' }}
    >
      {/* spinning conic ring */}
      <div className="portrait relative h-40 w-40 sm:h-52 sm:w-52 min-[960px]:h-64 min-[960px]:w-64">
        <div
          className="absolute -inset-2 rounded-full opacity-70"
          style={{
            background: 'var(--portrait-ring)',
            animation: 'spinRing 8s linear infinite',
          }}
        />
        <div className="absolute -inset-1 rounded-full bg-background" />
        <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-aurora/20 shadow-[var(--portrait-shadow)]">
          <Image
            src={profile.heroImage || '/placeholder.svg'}
            alt={profile.name}
            fill
            priority
            sizes="(max-width: 640px) 160px, (max-width: 768px) 208px, 256px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  )
}
export function Hero() {
  return (
    <section className="hero relative flex min-h-svh flex-col justify-end overflow-hidden">
      {/* Welcome zone */}
      <div className="hero-intro flex flex-1 flex-col items-center justify-center px-6 pb-8 pt-32 text-center">
        <div
          className="mb-6 flex items-center justify-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-aurora sm:tracking-[0.5em] sm:text-[0.78rem]"
        >
          <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-aurora sm:block" />
          Welcome to my Portfolio
          <span className="hidden h-px w-8 bg-gradient-to-l from-transparent to-aurora sm:block" />
        </div>
        <h1
          className="max-w-3xl px-2 text-balance font-serif text-[1.65rem] font-normal leading-tight text-[var(--headline)] sm:text-5xl lg:text-6xl"
        >
          I let my{' '}
          <span className="text-gradient-animate font-bold">
            work <span className="hero-emphasis">do the talking.</span>
          </span>
        </h1>
        <p
          className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground"
        >
          Focused on clean interfaces, solid backends, and{' '}
          <strong className="font-medium text-[var(--emphasis)]">
            secure, production-ready delivery.
          </strong>
        </p>
      </div>
      {/* Bottom strip */}
      <div className="hero-signature relative px-4 pb-10 sm:px-6 sm:pb-12 min-[960px]:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="signature-content flex flex-col items-center gap-8 min-[960px]:flex-row min-[960px]:items-end min-[960px]:justify-between min-[960px]:gap-10">
            {/* Name */}
            <div
              className="order-2 flex-1 text-center min-[960px]:order-1 min-[960px]:text-left"
            >
              <div className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.4em] text-muted-foreground">
                {profile.role}
              </div>
              <div className="font-serif text-2xl font-bold leading-none text-foreground sm:text-3xl">
                Christian <em className="font-normal not-italic text-gradient">Paul</em>
                <br />
                Amantiad
              </div>
              <div className="hero-roles mt-4 flex flex-wrap justify-center gap-2 min-[960px]:justify-start">
                {roleTags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-white/[0.025] px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-aurora/35 hover:text-aurora"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            {/* Photo */}
            <div
              className="order-1 flex-shrink-0 min-[960px]:order-2"
            >
              <TiltCard />
            </div>
            {/* CTAs */}
            <div
              className="hero-actions order-3 flex flex-1 flex-col items-center gap-3 min-[960px]:items-end"
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-md bg-gradient-to-br from-aurora to-aurora-blue px-6 py-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-primary-foreground glow-teal transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_50px_rgba(0,255,200,0.4)]"
              >
                View My Work
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-aurora/30 px-6 py-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-aurora backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-aurora hover:bg-aurora/8"
              >
                <Mail size={14} />
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
