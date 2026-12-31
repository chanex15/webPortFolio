import { profile } from '@/lib/portfolio-data'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border px-6 py-10 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">
          © 2026 {profile.name} — All rights reserved
        </span>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
          Portfolio
        </span>
      </div>
    </footer>
  )
}
