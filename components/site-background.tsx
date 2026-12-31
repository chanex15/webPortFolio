'use client'

export function SiteBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="cloud-sky pointer-events-none absolute inset-0">
        <div className="cloud-haze cloud-haze-one" />
        <div className="cloud-haze cloud-haze-two" />
        <div className="cloud-bank cloud-bank-high" />
        <div className="cloud-bank cloud-bank-low" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,5,0.62)_100%)]" />
    </div>
  )
}
