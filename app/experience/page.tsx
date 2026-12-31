import { Footer } from '@/components/footer'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { experience } from '@/lib/portfolio-data'

export const metadata = {
  title: 'Experience — Christian Paul Amantiad',
  description: 'Experience and professional timeline.',
}

export default function ExperiencePage() {
  return (
    <>
      <section className="px-4 pt-32 pb-20 sm:px-6 md:px-12 md:pt-36">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <SectionHeading eyebrow="Career" title="Experience &" highlight="timeline" />
          </Reveal>

          <div className="relative mt-16">
            <span className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-aurora/60 via-border to-transparent md:left-1/2" aria-hidden="true" />
            <div className="space-y-12">
              {experience.map((job, index) => (
                <Reveal key={job.role} delay={index * 0.05}>
                  <div className={`relative pl-12 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:pl-0 md:text-right' : 'md:ml-auto md:pl-12'}`}>
                    <span className={`absolute left-[6px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-aurora bg-background md:left-auto ${index % 2 === 0 ? 'md:-right-[7px]' : 'md:-left-[7px]'}`} aria-hidden="true" />
                    <div className="rounded-2xl glass p-6 text-left">
                      <span className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-aurora">{job.period}</span>
                      <h3 className="mt-2 font-serif text-xl font-bold text-foreground">{job.role}</h3>
                      <p className="mt-0.5 text-sm font-medium text-muted-foreground">{job.company}</p>
                      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">{job.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                          <span key={skill} className="rounded-full border border-border bg-white/[0.025] px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
