'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { roleTags } from '@/lib/portfolio-data'
import type { Profile } from '@/lib/portfolio-data'
import { ArrowRight, Mail } from 'lucide-react'

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-8 pt-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center justify-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-aurora sm:tracking-[0.5em] sm:text-[0.78rem]"
        >
          <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-aurora sm:block" />
          Welcome to my Portfolio
          <span className="hidden h-px w-8 bg-gradient-to-l from-transparent to-aurora sm:block" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-3xl px-2 text-balance font-serif text-[1.65rem] font-normal leading-tight text-[rgba(220,235,255,0.78)] sm:text-5xl lg:text-6xl"
        >
          I let my <span className="text-gradient-animate font-bold">work do the talking.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground"
        >
          Focused on clean interfaces, solid backends, and{' '}
          <strong className="font-medium text-[rgba(220,235,255,0.9)]">
            secure, production-ready delivery.
          </strong>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-aurora/20 bg-aurora/5 px-5 py-2 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-aurora backdrop-blur-md"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-aurora shadow-[0_0_8px_#00ffc8]"
            style={{ animation: 'pulseDot 2s ease-in-out infinite' }}
          />
          A collection of websites &amp; projects I built
        </motion.div>
      </div>

      <div className="relative px-4 pb-10 sm:px-6 sm:pb-12 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-between md:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex-1 text-center md:text-left"
            >
              <div className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.4em] text-muted-foreground">
                {profile.role}
              </div>
              <div className="font-serif text-2xl font-bold leading-none text-foreground sm:text-3xl">
                {profile.firstName} <em className="font-normal not-italic text-gradient">{profile.middleName}</em>
                <br />
                {profile.lastName}
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                {roleTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-white/[0.025] px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-aurora/35 hover:text-aurora"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="shrink-0"
            >
              <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-aurora/35 bg-card shadow-xl sm:h-36 sm:w-36">
                <Image
                  src={profile.heroImage}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 112px, 144px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex flex-col items-center gap-3 md:items-end"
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
