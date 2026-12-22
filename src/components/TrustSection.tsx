import { Award } from 'lucide-react'
import { CERTIFICATIONS, OEM_PARTNERS } from '../data/companyData'
import { useInView } from '../hooks/useInView'

export function TrustSection() {
  const { ref, isVisible } = useInView()

  return (
    <section className="bg-white text-[#0A0F14] py-24 md:py-28 border-b border-slate-200/80 overflow-hidden">
      <div
        ref={ref}
        className={`max-w-[1380px] mx-auto px-6 md:px-10 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* OEM Partners Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-slate-400">
            Trusted Across Global Material Handling &amp; Engineering Fleets
          </span>
        </div>

        {/* Clean Infinite Marquee */}
        <div className="mt-10 relative overflow-hidden py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="animate-marquee flex items-center gap-16 pr-16">
            {[...OEM_PARTNERS, ...OEM_PARTNERS].map((brand, idx) => (
              <span
                key={`${brand}-${idx}`}
                className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-slate-300 hover:text-[#0A0F14] transition-colors whitespace-nowrap select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mt-20 pt-16 border-t border-slate-200/80">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00875F] font-medium">
                05 / Compliance &amp; Safety
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em]">
                Certified to the world’s strictest standards.
              </h2>
            </div>
            <p className="text-[14px] text-slate-600 max-w-md leading-relaxed">
              Every industrial, marine, and stationary system passes rigorous classification,
              electrical safety, transport, and automotive-grade quality audits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="rounded-xl border border-slate-200 bg-[#F9FAFB] p-6 hover:border-[#00B37E]/50 hover:bg-white transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-mono-tabular text-lg font-semibold text-[#0A0F14]">
                    {cert.code}
                  </span>
                  <Award className="w-4 h-4 text-[#00875F]" />
                </div>
                <div className="text-[13px] font-medium text-slate-700 mt-2">{cert.name}</div>
                <p className="text-[12.5px] text-slate-500 mt-1.5 leading-relaxed">{cert.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
