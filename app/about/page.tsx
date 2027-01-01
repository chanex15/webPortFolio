import Image from 'next/image'
import Link from 'next/link'
import { Footer } from '@/components/footer'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { GitHubCalendar } from '@/components/github-calendar'
import { getProfile } from '@/lib/cms'
import { aboutParagraphs, stats, roleTags, skillGroups } from '@/lib/portfolio-data'
import { ArrowRight, MapPin, GraduationCap, ShieldCheck, Download } from 'lucide-react'

export const metadata = {
  title: 'About — Christian Paul Amantiad',
  description: 'Background, skills, and professional interests.',
}

export default async function AboutPage() {
  const profile = await getProfile()
  const facts = [
    { icon: MapPin, label: 'Where I’m based', value: profile.location },
    { icon: GraduationCap, label: 'Where I studied', value: `${profile.school} · ${profile.gradYear}` },
    { icon: ShieldCheck, label: 'What I offer', value: profile.goal },
  ]

  return (
    <>
      <section className="px-4 pt-32 pb-20 sm:px-6 md:px-12 md:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionHeading eyebrow="About Me" title="Driven by curiosity," highlight="grounded in discipline" />
            <div className="mt-8 space-y-5">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-pretty leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {roleTags.map((tag) => (
                <span key={tag} className="rounded-full border border-aurora/25 bg-aurora/5 px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-aurora">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-aurora px-6 py-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-primary-foreground transition-all hover:-translate-y-0.5 glow-teal"
              >
                Let&apos;s work together
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-aurora/30 px-6 py-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-aurora transition-colors hover:border-aurora"
              >
                <Download size={14} />
                Download resume
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-card">
              <Image
                src={profile.aboutImage}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 35vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:px-12">
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.1}>
              <div className="rounded-2xl glass p-8 text-center">
                <div className="font-serif text-4xl font-bold text-gradient">{stat.num}</div>
                <div className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:px-12">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 0.1}>
              <div className="flex h-full items-start gap-4 rounded-2xl glass p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-aurora/20 bg-aurora/5 text-aurora">
                  <fact.icon size={18} />
                </div>
                <div>
                  <div className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">{fact.label}</div>
                  <div className="mt-1 font-medium text-foreground">{fact.value}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:px-12">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <GitHubCalendar />
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 md:px-12">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <SectionHeading center eyebrow="Skills" title="Technical" highlight="competencies" />
          </Reveal>
          <div className="mt-14 space-y-10">
            {skillGroups.map((group, groupIndex) => (
              <Reveal key={group.label} delay={groupIndex * 0.08}>
                <div className="grid gap-4 md:grid-cols-[180px_1fr] md:items-start">
                  <div className="flex items-center gap-3 md:pt-1.5">
                    <span className="h-px w-6 bg-gradient-to-r from-aurora to-transparent" />
                    <h3 className="font-mono text-[0.75rem] uppercase tracking-[0.3em] text-aurora">{group.label}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span key={skill} className="rounded-xl border border-border bg-secondary px-4 py-2 text-sm text-foreground transition-colors hover:border-aurora/40 hover:text-aurora">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
