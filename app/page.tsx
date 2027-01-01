import Link from 'next/link'
import { Hero } from '@/components/hero'
import { Footer } from '@/components/footer'
import { ProjectCard } from '@/components/project-card'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { getProfile, getPublishedProjects } from '@/lib/cms'
import { ArrowRight, User, FolderGit2, Briefcase } from 'lucide-react'

const quickLinks = [
  {
    href: '/about',
    icon: User,
    title: 'About Me',
    desc: 'My story, background, and what drives me as a developer.',
  },
  {
    href: '/projects',
    icon: FolderGit2,
    title: 'Projects',
    desc: 'A live collection of websites and apps I have shipped.',
  },
  {
    href: '/experience',
    icon: Briefcase,
    title: 'Experience',
    desc: 'My journey, timeline, and core competencies.',
  },
]

export default async function HomePage() {
  const [projects, profile] = await Promise.all([
    getPublishedProjects(),
    getProfile(),
  ])

  return (
    <>
      <Hero profile={profile} />

      <section className="px-4 py-20 sm:px-6 sm:py-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading center eyebrow="Portfolio" title="Featured" highlight="projects" />
          </Reveal>
          {projects.length ? (
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 3).map((project, index) => (
                <ProjectCard key={project.name} project={project} index={index} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-center text-sm leading-relaxed text-muted-foreground">
              Projects will appear here when they&apos;re ready to share.
            </p>
          )}
          <Reveal className="mt-12 flex justify-center">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-md border border-aurora/30 px-6 py-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-aurora transition-all hover:-translate-y-0.5 hover:bg-aurora/8"
            >
              View All Projects
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 sm:py-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading center eyebrow="Explore" title="Explore my" highlight="portfolio" />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {quickLinks.map((link, index) => (
              <Reveal key={link.href} delay={index * 0.1}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col rounded-2xl glass p-8 transition-all hover:-translate-y-1 hover:border-aurora/30"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-aurora/20 bg-aurora/5 text-aurora">
                    <link.icon size={20} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground">{link.title}</h3>
                  <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {link.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-aurora">
                    Explore
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
