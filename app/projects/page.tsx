import Link from 'next/link'
import { Suspense } from 'react'
import { Footer } from '@/components/footer'
import { SectionHeading } from '@/components/section-heading'
import { ProjectsExplorer } from '@/components/projects-explorer'
import { Reveal } from '@/components/reveal'
import { getPublishedProjects } from '@/lib/cms'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Projects — Christian Paul Amantiad',
  description: 'Selected projects and work.',
}

export default async function ProjectsPage() {
  const projects = await getPublishedProjects()

  return (
    <>
      <section className="px-4 pt-32 pb-16 sm:px-6 md:px-12 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading eyebrow="Selected Work" title="Projects" highlight="& work" />
            <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {projects.length
                ? 'A selection of work, added as it is ready to share.'
                : 'This space is ready for projects. Add and publish them whenever you are ready.'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <Suspense fallback={<div className="h-10" />}>
            <ProjectsExplorer projects={projects} />
          </Suspense>
        </div>
      </section>

      <section className="px-4 pb-28 sm:px-6 md:px-12">
        <Reveal className="mx-auto max-w-4xl">
          <div className="rounded-3xl glass p-10 text-center md:p-16">
            <h2 className="text-balance font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Have a project in <em className="not-italic text-gradient">mind?</em>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
              When you&apos;re ready to share your contact details, visitors can reach you here.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-md bg-aurora px-7 py-3.5 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-primary-foreground transition-all hover:-translate-y-0.5 glow-teal"
            >
              Contact
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  )
}
