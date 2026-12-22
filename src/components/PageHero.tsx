import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  to?: string
}

interface PageHeroProps {
  eyebrow: string
  title: string
  description: string
  breadcrumbs: BreadcrumbItem[]
  image?: string
  imageAlt?: string
  metrics?: { value: string; label: string }[]
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  imageAlt,
  metrics,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#070B0E] text-white pt-28 md:pt-32 pb-14 md:pb-16 overflow-hidden border-b border-white/10">
      {image ? (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={imageAlt || title}
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(7,11,14,0.96) 0%, rgba(7,11,14,0.82) 55%, rgba(7,11,14,0.68) 100%)',
            }}
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-arch-grid opacity-80" />
      )}

      <div
        className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full opacity-18 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00B37E 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-10">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-slate-400">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 text-slate-600" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#00D695] font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00B37E]">
            {eyebrow}
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.03em] leading-[1.06] text-white">
            {title}
          </h1>
          <p className="mt-5 text-base sm:text-[17px] text-slate-300/90 leading-relaxed max-w-2xl font-light">
            {description}
          </p>
        </div>

        {metrics && metrics.length > 0 ? (
          <div className="mt-10 pt-7 border-t border-white/12 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display font-mono-tabular text-2xl sm:text-[26px] font-medium text-white">
                  {m.value}
                </div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
