import { useState } from 'react'
import { TECH_LAYERS } from '../data/companyData'
import { useInView } from '../hooks/useInView'

export function TechnologySection() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { ref, isVisible } = useInView()
  const active = TECH_LAYERS[selectedIndex]

  return (
    <section
      id="technology"
      className="relative bg-[#070B0E] text-white py-24 md:py-32 bg-arch-grid overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[560px] h-[560px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00B37E 0%, transparent 70%)' }}
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-[1380px] mx-auto px-6 md:px-10 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14">
          <div className="max-w-2xl">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00B37E]">
              02 / Vertical Integration
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
              Full-chain control from cell chemistry to turnkey system.
            </h2>
          </div>
          <p className="text-slate-400 max-w-md text-[15px] leading-relaxed">
            Backed by our CNAS-accredited battery research institute and 151+ core patents, EIKTO
            develops and manufactures every critical layer in-house.
          </p>
        </div>

        {/* Interactive 5-layer horizontal architecture selector */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-12">
          {TECH_LAYERS.map((layer, idx) => {
            const isSelected = idx === selectedIndex
            return (
              <button
                key={layer.step}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group text-left rounded-xl border px-5 py-5 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#00B37E]/70 bg-[#00B37E]/[0.1]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-tabular text-[11px] ${
                      isSelected ? 'text-[#00B37E]' : 'text-slate-500'
                    }`}
                  >
                    {layer.step}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      isSelected ? 'bg-[#00B37E]' : 'bg-white/15 group-hover:bg-white/35'
                    }`}
                  />
                </div>
                <div className="mt-3 font-display text-base sm:text-lg font-medium text-white">
                  {layer.shortLabel}
                </div>
                <div className="mt-1 text-[12px] text-slate-400 truncate">{layer.title}</div>
              </button>
            )
          })}
        </div>

        {/* Detail card + Smart Factory Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0C1217]/90 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00B37E]">
                Layer {active.step} · {active.title}
              </div>
              <h3 className="mt-4 font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-snug text-white">
                {active.headline}
              </h3>
              <p className="mt-5 text-[15px] leading-relaxed text-slate-300/90">
                {active.description}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-4">
              {active.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display font-mono-tabular text-xl sm:text-2xl font-medium text-white">
                    {m.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-slate-400 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#0C1217]">
              <img
                src="./images/factory.jpg"
                alt="Precision Short Blade prismatic LFP cells inside an automated smart factory"
                className="w-full h-full object-cover opacity-90"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(7,11,14,0.08) 0%, rgba(7,11,14,0.72) 100%)',
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00B37E]">
                    5G Zero-Carbon Manufacturing
                  </span>
                  <div className="font-display text-xl sm:text-2xl font-medium text-white mt-1">
                    Automotive-grade automated cell &amp; module assembly
                  </div>
                </div>
                <span className="font-mono-tabular text-[11px] text-slate-300 border border-white/20 rounded-full px-3.5 py-1.5 backdrop-blur-md self-start sm:self-auto">
                  CNAS · IATF 16949
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
