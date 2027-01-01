import Link from 'next/link'
import { Footer } from '@/components/footer'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cms } from '@/lib/cms'
import { Mail, MapPin, ExternalLink } from 'lucide-react'

export const metadata = {
  title: 'Contact — Christian Paul Amantiad',
  description: 'Contact Christian Paul Amantiad through email and social profiles.',
}

export default async function ContactPage() {
  const contact = (await cms.getEntry('contact', 'contact-details'))?.data
  const links = [
    { label: 'GitHub', href: contact?.github },
    { label: 'LinkedIn', href: contact?.linkedin },
    { label: 'Website', href: contact?.website },
    { label: 'Facebook', href: contact?.facebook },
    { label: 'JobStreet', href: contact?.jobstreet },
    { label: 'Telegram', href: contact?.telegram },
    { label: 'Resume', href: contact?.resume },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href))
  const hasDetails = Boolean(contact?.email || contact?.location || links.length)

  return (
    <>
      <section className="px-4 pt-32 pb-16 sm:px-6 md:px-12 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading eyebrow="Contact" title="Let&apos;s work" highlight="together" />
            <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {hasDetails
                ? 'Reach out through the details below.'
                : 'Contact details will be added here when you are ready to share them.'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-28 sm:px-6 md:px-12">
        <Reveal className="mx-auto max-w-3xl">
          {hasDetails ? (
            <div className="space-y-4">
              {contact?.email && (
                <Link
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-4 rounded-2xl glass p-6 transition-colors hover:border-aurora/30"
                >
                  <Mail className="text-aurora" size={18} />
                  <span className="text-foreground">{contact.email}</span>
                </Link>
              )}
              {contact?.location && (
                <div className="flex items-center gap-4 rounded-2xl glass p-6">
                  <MapPin className="text-aurora" size={18} />
                  <span className="text-foreground">{contact.location}</span>
                </div>
              )}
              {links.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-2xl glass p-6 transition-colors hover:border-aurora/30"
                >
                  <span className="text-foreground">{item.label}</span>
                  <ExternalLink className="text-aurora" size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl glass p-8 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-aurora">
                Coming soon
              </p>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                Add an email address, location, or social link in the CMS before publishing your contact details.
              </p>
            </div>
          )}
        </Reveal>
      </section>

      <Footer />
    </>
  )
}
