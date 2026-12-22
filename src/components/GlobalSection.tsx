import { useState } from 'react'
import { MapPin, Globe2 } from 'lucide-react'
import { GLOBAL_HUBS, type GlobalHub } from '../data/companyData'
import { useInView } from '../hooks/useInView'

const REGIONS = ['All', 'China', 'Europe', 'Eurasia', 'South America'] as const
type RegionFilter = (typeof REGIONS)[number]

export function GlobalSection() {
  const [region, setRegion] = useState<RegionFilter>('All')
  const [activeHub, setActiveHub] = useState<GlobalHub>(GLOBAL_HUBS[0])
  const { ref, isVisible } = useInView()

  const visibleHubs =
    region === 'All' ? GLOBAL_HUBS : GLOBAL_HUBS.filter((h) => h.region === region)

  return (
    <section
      id="global"
      className="relative bg-[#070B0E] text-white py-24 md:py-32 overflow-hidden"
    >
      <div
        ref={ref}
        className={`max-w-[1380px] mx-auto px-6 md:px-10 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
          <div className="max-w-2xl">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00B37E]">
              04 / Global Footprint
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
              Four manufacturing bases. Global service hubs.
            </h2>
          </div>
          <p className="text-slate-400 max-w-md text-[15px] leading-relaxed">
            Anchored in the Yangtze River Delta with localized operations in Italy, Turkey, and
            Brazil—delivering industrial lithium systems to 60+ countries and regions.
          </p>
        </div>

        {/* Network Map Visual */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0A1015] mb-10">
          <img
            src="./images/global-map.jpg"
            alt="EIKTO global network connecting China, Italy, Turkey, and Brazil"
            className="w-full h-[280px] sm:h-[380px] lg:h-[440px] object-cover object-center opacity-95"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,11,14,0.12) 0%, rgba(7,11,14,0.82) 100%)',
            }}
          />
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#00B37E] font-mono-tabular text-[11px] uppercase tracking-[0.18em]">
                <Globe2 className="w-3.5 h-3.5" />
                Selected Hub · {activeHub.region}
              </div>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-medium text-white">
                {activeHub.name}
              </h3>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">{activeHub.description}</p>
            </div>
            <div className="shrink-0 rounded-full border border-[#00B37E]/40 bg-[#00B37E]/10 px-4 py-2 font-mono-tabular text-[11px] text-[#00D695] backdrop-blur-md">
              {activeHub.highlight}
            </div>
          </div>
        </div>

        {/* Region Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-7">
          {REGIONS.map((r) => {
            const selected = r === region
            return (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRegion(r)
                  const first = r === 'All' ? GLOBAL_HUBS[0] : GLOBAL_HUBS.find((h) => h.region === r)
                  if (first) setActiveHub(first)
                }}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#00B37E] text-[#04110C]'
                    : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/30'
                }`}
              >
                {r}
              </button>
            )
          })}
        </div>

        {/* Hub Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleHubs.map((hub) => {
            const isSelected = hub.id === activeHub.id
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => setActiveHub(hub)}
                className={`text-left rounded-xl border p-5 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#00B37E]/70 bg-[#00B37E]/[0.09]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#00B37E]">
                    {hub.region}
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                </div>
                <div className="mt-2.5 font-display text-lg font-medium text-white">
                  {hub.name}
                </div>
                <div className="text-[12px] text-slate-400 mt-1">{hub.entity}</div>
                <div className="text-[11px] text-slate-500 mt-3 pt-3 border-t border-white/10">
                  {hub.role}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
