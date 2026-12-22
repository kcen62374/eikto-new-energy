import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { SOLUTIONS, VOLTAGE_MATRIX, type SolutionId } from '../data/companyData'
import { useInView } from '../hooks/useInView'

interface SolutionsSectionProps {
  onRequestQuote: (topic: string) => void
}

export function SolutionsSection({ onRequestQuote }: SolutionsSectionProps) {
  const [activeId, setActiveId] = useState<SolutionId>('forklift')
  const [voltageTab, setVoltageTab] = useState<'24V' | '48V' | '80V'>('48V')
  const { ref, isVisible } = useInView()

  const active = SOLUTIONS.find((s) => s.id === activeId) ?? SOLUTIONS[0]
  const activeVoltage = VOLTAGE_MATRIX.find((v) => v.voltage === voltageTab) ?? VOLTAGE_MATRIX[1]

  return (
    <section id="solutions" className="bg-white text-[#0A0F14] py-24 md:py-32">
      <div
        ref={ref}
        className={`max-w-[1380px] mx-auto px-6 md:px-10 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-slate-200">
          <div className="max-w-2xl">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00875F] font-medium">
              01 / Application Domains
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#0A0F14] leading-[1.08]">
              Engineered for high-duty electrification.
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-[15px] leading-relaxed">
            Purpose-built LiFePO₄ power architectures designed to replace diesel and lead-acid
            across warehouses, mines, waterways, and industrial grids.
          </p>
        </div>

        {/* Interactive domain tabs */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200"
          role="tablist"
          aria-label="Solution Domains"
        >
          {SOLUTIONS.map((item) => {
            const isSelected = item.id === activeId
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`relative text-left px-4 sm:px-6 py-6 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-50/90 text-[#0A0F14]'
                    : 'text-slate-500 hover:text-[#0A0F14] hover:bg-slate-50/50'
                }`}
              >
                <span
                  className={`font-mono-tabular text-[11px] tracking-[0.18em] ${
                    isSelected ? 'text-[#00875F]' : 'text-slate-400'
                  }`}
                >
                  {item.index}
                </span>
                <div className="mt-1.5 font-display text-base sm:text-lg font-medium">
                  {item.title}
                </div>
                {isSelected ? (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#00B37E]" />
                ) : null}
              </button>
            )
          })}
        </div>

        {/* Active solution editorial split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-slate-100 aspect-[16/10] shadow-[0_24px_60px_-28px_rgba(10,15,20,0.2)]">
              <img
                key={active.image}
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070B0E]/70 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap gap-6 text-white">
                {active.highlights.map((h) => (
                  <div key={h.label}>
                    <div className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-slate-300">
                      {h.label}
                    </div>
                    <div className="font-display text-lg font-medium mt-0.5">{h.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-slate-500">
              {active.subtitle}
            </span>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#0A0F14]">
              {active.title}
            </h3>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-600">{active.description}</p>

            <ul className="mt-7 space-y-3.5">
              {active.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-[14px] text-slate-700 leading-snug">
                  <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-[#00B37E]/12 text-[#00875F] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[2.8]" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onRequestQuote(active.title)}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0A0F14] text-white px-6 py-3 text-sm font-medium hover:bg-[#00875F] transition-colors cursor-pointer"
              >
                {active.ctaLabel}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean interactive Traction Voltage Reference Bar */}
        <div className="mt-20 rounded-2xl border border-slate-200 bg-[#F6F8F9] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 border-b border-slate-200/80">
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                Industrial Traction Reference
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-medium text-[#0A0F14]">
                Standard Voltage Platforms
              </h3>
            </div>
            <div className="inline-flex rounded-full bg-white p-1 border border-slate-200 self-start">
              {VOLTAGE_MATRIX.map((v) => (
                <button
                  key={v.voltage}
                  type="button"
                  onClick={() => setVoltageTab(v.voltage as '24V' | '48V' | '80V')}
                  className={`font-mono-tabular px-5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    voltageTab === v.voltage
                      ? 'bg-[#0A0F14] text-white'
                      : 'text-slate-600 hover:text-[#0A0F14]'
                  }`}
                >
                  {v.voltage}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Nominal Voltage
              </div>
              <div className="font-mono-tabular text-lg font-medium text-[#0A0F14] mt-1">
                {activeVoltage.nominal}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Standard Capacities
              </div>
              <div className="text-[15px] font-medium text-[#0A0F14] mt-1">
                {activeVoltage.capacities}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Cycle Life
              </div>
              <div className="font-mono-tabular text-[15px] font-medium text-[#0A0F14] mt-1">
                {activeVoltage.cycleLife}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Target Equipment
              </div>
              <div className="text-[14px] text-slate-700 mt-1 leading-relaxed">
                {activeVoltage.applications}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Communication &amp; Protection
              </div>
              <div className="text-[14px] text-slate-700 mt-1 leading-relaxed">
                {activeVoltage.protocol} · {activeVoltage.protection}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Operating Temperature
              </div>
              <div className="text-[14px] text-slate-700 mt-1 leading-relaxed">
                {activeVoltage.tempRange}
              </div>
            </div>
          </div>
          <p className="mt-6 pt-5 border-t border-slate-200/70 text-[12px] text-slate-500">
            Note: Steel tray dimensions and counterweight ballast are custom-engineered to match
            specific OEM battery compartments (Toyota, Linde, Hyster, Jungheinrich, Heli, EP, and more).
          </p>
        </div>
      </div>
    </section>
  )
}
