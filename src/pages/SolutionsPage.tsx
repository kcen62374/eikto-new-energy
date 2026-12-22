import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { PRODUCTS, SOLUTIONS, VOLTAGE_MATRIX } from '../data/companyData'
import { SOLUTION_DETAILS } from '../data/siteContent'
import { PageHero } from '../components/PageHero'
import { SubNavBar } from '../components/SubNavBar'

const SUB_NAV = [
  { label: 'Overview', to: '/solutions' },
  { label: 'Industrial Vehicles', to: '/solutions/industrial-vehicles' },
  { label: 'Heavy-Duty Machinery', to: '/solutions/heavy-machinery' },
  { label: 'Marine Propulsion', to: '/solutions/marine-propulsion' },
  { label: 'Energy Storage (ESS)', to: '/solutions/energy-storage' },
]

export function SolutionsPage() {
  const { slug } = useParams<{ slug?: string }>()
  const [voltageTab, setVoltageTab] = useState<'24V' | '48V' | '80V'>('48V')

  const matchedSolution = slug
    ? SOLUTIONS.find((s) => SOLUTION_DETAILS[s.id].slug === slug)
    : undefined

  useEffect(() => {
    document.title = matchedSolution
      ? `${matchedSolution.title} — Solutions | EIKTO New Energy`
      : 'Solutions — EIKTO New Energy'
  }, [matchedSolution])

  if (!matchedSolution) {
    return (
      <>
        <PageHero
          eyebrow="Application Domains"
          title="Electrification built for demanding duty cycles."
          description="Select an industry domain below to review engineering architecture, safety compliance, voltage configurations, and matching EIKTO battery platforms."
          breadcrumbs={[{ label: 'Solutions' }]}
          image="./images/forklift.jpg"
          metrics={[
            { value: '4 Domains', label: 'Core Verticals' },
            { value: '24V – 1,000V', label: 'System Range' },
            { value: 'CCS & DNV', label: 'Marine Approvals' },
            { value: '60+ Markets', label: 'Global Deployment' },
          ]}
        />
        <SubNavBar items={SUB_NAV} />

        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 space-y-12">
            {SOLUTIONS.map((sol, idx) => {
              const detail = SOLUTION_DETAILS[sol.id]
              const isReversed = idx % 2 === 1
              return (
                <article
                  key={sol.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-slate-200 last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                    <Link
                      to={`/solutions/${detail.slug}`}
                      className="block overflow-hidden rounded-2xl aspect-[16/10] bg-slate-100 group"
                    >
                      <img
                        src={sol.image}
                        alt={sol.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                    <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                      {sol.index} / {sol.subtitle}
                    </span>
                    <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em]">
                      {sol.title}
                    </h2>
                    <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                      {sol.description}
                    </p>
                    <div className="mt-6 grid grid-cols-3 gap-4 py-5 border-y border-slate-200">
                      {sol.highlights.map((h) => (
                        <div key={h.label}>
                          <div className="font-display font-mono-tabular text-lg font-medium text-[#0A0F14]">
                            {h.value}
                          </div>
                          <div className="text-[11px] uppercase tracking-[0.12em] text-slate-500 mt-0.5">
                            {h.label}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        to={`/solutions/${detail.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0A0F14] text-white px-6 py-3 text-sm font-medium hover:bg-[#00875F] transition-colors"
                      >
                        Explore {sol.title}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/contact?topic=${encodeURIComponent(sol.title)}`}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 text-[#0A0F14] px-6 py-3 text-sm font-medium hover:border-[#0A0F14] transition-colors"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </>
    )
  }

  const detail = SOLUTION_DETAILS[matchedSolution.id]
  const relatedProducts = PRODUCTS.filter((p) => detail.relatedProductIds.includes(p.id))
  const activeVoltage = VOLTAGE_MATRIX.find((v) => v.voltage === voltageTab) ?? VOLTAGE_MATRIX[1]

  return (
    <>
      <PageHero
        eyebrow={`Solutions · ${matchedSolution.index}`}
        title={matchedSolution.title}
        description={detail.heroTagline}
        breadcrumbs={[
          { label: 'Solutions', to: '/solutions' },
          { label: matchedSolution.title },
        ]}
        image={matchedSolution.image}
        imageAlt={matchedSolution.imageAlt}
        metrics={detail.advantages.map((a) => ({ value: a.metric, label: a.label }))}
      />
      <SubNavBar items={SUB_NAV} />

      {/* Overview & Challenges */}
      <section className="bg-white text-[#0A0F14] py-20 md:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                Mission Profile
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em]">
                {matchedSolution.subtitle}
              </h2>
              <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                {matchedSolution.description}
              </p>

              <ul className="mt-7 space-y-3">
                {matchedSolution.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px] text-slate-700">
                    <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-[#00B37E]/12 text-[#00875F] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[2.8]" />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Engineering Challenges Addressed
              </span>
              {detail.challenges.map((ch, idx) => (
                <div
                  key={ch.title}
                  className="rounded-2xl border border-slate-200 bg-[#F6F8F9] p-6 sm:p-7"
                >
                  <div className="font-mono-tabular text-[11px] text-[#00875F]">
                    0{idx + 1} / CHALLENGE
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#0A0F14]">
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-slate-600 leading-relaxed">{ch.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Industrial Vehicles Voltage Table */}
          {matchedSolution.id === 'forklift' ? (
            <div className="mt-16 rounded-2xl border border-slate-200 bg-[#F6F8F9] p-6 sm:p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 border-b border-slate-200">
                <div>
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                    Reference Datasheet
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-medium">
                    Standard Voltage Platforms (24V / 48V / 80V)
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
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Nominal Voltage</div>
                  <div className="font-mono-tabular text-lg font-medium mt-1">{activeVoltage.nominal}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Capacities</div>
                  <div className="text-[15px] font-medium mt-1">{activeVoltage.capacities}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Cycle Life</div>
                  <div className="font-mono-tabular text-[15px] font-medium mt-1">{activeVoltage.cycleLife}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Equipment Match</div>
                  <div className="text-[14px] text-slate-700 mt-1">{activeVoltage.applications}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Communication &amp; IP</div>
                  <div className="text-[14px] text-slate-700 mt-1">{activeVoltage.protocol} · {activeVoltage.protection}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Operating Temp</div>
                  <div className="text-[14px] text-slate-700 mt-1">{activeVoltage.tempRange}</div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Architecture Steps */}
      <section className="bg-[#070B0E] text-white py-20 md:py-24 bg-arch-grid">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00B37E]">
            System Architecture
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium">
            How EIKTO engineers this platform.
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {detail.architectureSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-white/10 bg-[#0C1217]/90 p-6"
              >
                <span className="font-mono-tabular text-xs text-[#00B37E]">{s.step}</span>
                <h3 className="mt-3 font-display text-xl font-medium">{s.title}</h3>
                <p className="mt-2.5 text-[13.5px] text-slate-400 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-white/10">
            <div className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-400 mb-4">
              Target Applications
            </div>
            <div className="flex flex-wrap gap-2.5">
              {detail.useCases.map((uc) => (
                <span
                  key={uc}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13px] text-slate-200"
                >
                  {uc}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products + CTA */}
      <section className="bg-[#F6F8F9] text-[#0A0F14] py-20 md:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                Compatible Platforms
              </span>
              <h2 className="mt-2 font-display text-3xl font-medium">Recommended products.</h2>
            </div>
            <Link
              to={`/contact?topic=${encodeURIComponent(matchedSolution.title)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0F14] text-white px-6 py-3 text-sm font-medium hover:bg-[#00875F] transition-colors self-start"
            >
              {matchedSolution.ctaLabel}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className="group rounded-2xl bg-white border border-slate-200 p-6 hover:border-[#00B37E]/60 transition-all"
              >
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#00875F]">
                  {p.category} · {p.highlight}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium group-hover:text-[#00875F] transition-colors">
                  {p.name}
                </h3>
                <p className="text-[13px] text-slate-500 mt-1">{p.series}</p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[12.5px]">
                  <span className="font-mono-tabular text-slate-700">{p.voltage}</span>
                  <span className="inline-flex items-center gap-1 text-[#0A0F14] font-medium">
                    Full Specs <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
