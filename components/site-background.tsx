'use client'

export function SiteBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <style>{`\n        @keyframes cloudscapeDrift {\n          from { background-position: 46% 48%; }\n          to { background-position: 54% 52%; }\n        }\n        .cloudscape-drift {\n          background-size: 108% 108%;\n          animation: cloudscapeDrift 70s ease-in-out infinite alternate;\n          will-change: background-position;\n        }\n        @media (prefers-reduced-motion: reduce) {\n          .cloudscape-drift {\n            animation: none;\n            background-position: center;\n            will-change: auto;\n          }\n        }\n      `}</style>
      <div
        className="cloudscape-drift absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/cloudscape-4k.webp')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,5,0.22)_0%,rgba(0,0,5,0.08)_42%,rgba(0,0,5,0.44)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(0,0,5,0.56)_100%)]" />
    </div>
  )
}
