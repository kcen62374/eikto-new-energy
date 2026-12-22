import { Building2, Calendar, Leaf, TrendingUp } from 'lucide-react'
import { EXHIBITIONS, MILESTONES } from '../data/companyData'
import { useInView } from '../hooks/useInView'

export function HeritageSection() {
  const { ref, isVisible } = useInView()

  return (
    <section id="heritage" className="bg-[#F6F8F9] text-[#0A0F14] py-24 md:py-32">
      <div
        ref={ref}
        className={`max-w-[1380px] mx-auto px-6 md:px-10 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Header + Credentials */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00875F] font-medium">
              06 / Corporate Heritage
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
              Nearly two decades of battery discipline.
            </h2>
            <p className="mt-5 text-[15px] text-slate-600 leading-relaxed max-w-md">
              From pioneering 3C digital cells in Shenzhen to powering electric fleets and vessels
              globally, EIKTO New Energy combines disciplined engineering with institutional scale.
            </p>

            {/* Key Corporate Facts */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white border border-slate-200 p-5">
                <TrendingUp className="w-4 h-4 text-[#00875F]" />
                <div className="mt-3 font-display text-2xl font-medium text-[#0A0F14]">
                  RMB 1.06B
                </div>
                <div className="text-[12px] text-slate-500 mt-0.5">2024 Annual Revenue</div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-5">
                <Building2 className="w-4 h-4 text-[#00875F]" />
                <div className="mt-3 font-display text-2xl font-medium text-[#0A0F14]">
                  RMB 400M
                </div>
                <div className="text-[12px] text-slate-500 mt-0.5">Series B Financing</div>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-white border border-slate-200 p-5 flex items-start gap-3.5">
              <Leaf className="w-5 h-5 text-[#00875F] shrink-0 mt-0.5" />
              <div>
                <div className="text-[13px] font-semibold text-[#0A0F14]">
                  National &amp; Regional Recognition
                </div>
                <p className="text-[12.5px] text-slate-600 mt-1 leading-relaxed">
                  National High-Tech Enterprise · National Specialized &amp; Sophisticated “Little
                  Giant” · Chair Unit, Yangtze River Delta G60 New Energy Industry Alliance.
                </p>
              </div>
            </div>
          </div>

          {/* Right Timeline */}
          <div className="lg:col-span-7 space-y-4">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="group rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 flex flex-col sm:flex-row gap-4 sm:gap-8 hover:border-[#00B37E]/50 transition-colors"
              >
                <div className="shrink-0 sm:w-20">
                  <span className="font-display font-mono-tabular text-2xl font-semibold text-[#00875F]">
                    {item.year}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-[#0A0F14]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Exhibitions Bar */}
        <div className="mt-20 pt-14 border-t border-slate-200/90">
          <div className="flex items-center gap-2 text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-500 mb-6">
            <Calendar className="w-3.5 h-3.5 text-[#00875F]" />
            Global Industry Presence &amp; Exhibitions
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXHIBITIONS.map((show) => (
              <div
                key={show.name}
                className="rounded-xl bg-white border border-slate-200/80 px-5 py-4"
              >
                <div className="font-display text-lg font-medium text-[#0A0F14]">{show.name}</div>
                <div className="text-[12px] text-[#00875F] font-medium mt-0.5">{show.location}</div>
                <div className="text-[12px] text-slate-500 mt-1">{show.focus}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
