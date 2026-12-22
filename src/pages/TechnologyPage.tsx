import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { TECH_LAYERS } from '../data/companyData'
import { TECH_SUBPAGES } from '../data/siteContent'
import { PageHero } from '../components/PageHero'
import { SubNavBar } from '../components/SubNavBar'

const SUB_NAV = [
  { label: 'Overview', to: '/technology' },
  { label: 'Vertical Integration', to: '/technology/vertical-integration' },
  { label: 'Short Blade Tabless LFP', to: '/technology/short-blade' },
  { label: 'Smart BMS & Thermal', to: '/technology/bms-thermal' },
  { label: '5G Smart Manufacturing', to: '/technology/manufacturing' },
]

export function TechnologyPage() {
  const { slug } = useParams<{ slug?: string }>()
  const [selectedLayer, setSelectedLayer] = useState(0)

  const subPage = slug ? TECH_SUBPAGES.find((t) => t.slug === slug) : undefined

  useEffect(() => {
    document.title = subPage
      ? `${subPage.title} — Technology | EIKTO New Energy`
      : 'Technology & R&D — EIKTO New Energy'
  }, [subPage])

  if (!subPage) {
    const active = TECH_LAYERS[selectedLayer]
    return (
      <>
        <PageHero
          eyebrow="Technology & R&D"
          title="Full-chain control from cell chemistry to turnkey system."
          description="Explore EIKTO’s vertically integrated engineering platform—backed by 151+ core patents, CNAS-accredited laboratories, and 5G zero-carbon automated factories."
          breadcrumbs={[{ label: 'Technology' }]}
          image="./images/factory.jpg"
          metrics={[
            { value: '151+', label: 'Core Patents' },
            { value: '+50%', label: 'Short Blade Current' },
            { value: 'CNAS', label: 'Accredited Institute' },
            { value: '12 GWh', label: 'Planned Capacity' },
          ]}
        />
        <SubNavBar items={SUB_NAV} />

        {/* Interactive 5-layer diagram */}
        <section className="bg-[#070B0E] text-white py-20 md:py-24 bg-arch-grid">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-10">
              {TECH_LAYERS.map((layer, idx) => {
                const isSelected = idx === selectedLayer
                return (
                  <button
                    key={layer.step}
                    type="button"
                    onClick={() => setSelectedLayer(idx)}
                    className={`text-left rounded-xl border px-5 py-5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#00B37E]/70 bg-[#00B37E]/[0.1]'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <span className={`font-mono-tabular text-[11px] ${isSelected ? 'text-[#00B37E]' : 'text-slate-500'}`}>
                      {layer.step}
                    </span>
                    <div className="mt-2 font-display text-lg font-medium">{layer.shortLabel}</div>
                    <div className="text-[12px] text-slate-400 mt-0.5 truncate">{layer.title}</div>
                  </button>
                )
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0C1217] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00B37E]">
                  Layer {active.step} · {active.title}
                </div>
                <h2 className="mt-3 font-display text-3xl font-medium">{active.headline}</h2>
                <p className="mt-4 text-[15px] text-slate-300 leading-relaxed max-w-2xl">
                  {active.description}
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
                {active.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display font-mono-tabular text-xl sm:text-2xl font-medium text-white">
                      {m.value}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.12em] text-slate-400 mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sub-page Directory */}
        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <h2 className="font-display text-3xl sm:text-4xl font-medium mb-10">
              Deep-dive engineering tracks.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TECH_SUBPAGES.map((item) => (
                <Link
                  key={item.slug}
                  to={`/technology/${item.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8 hover:bg-white hover:border-[#00B37E]/60 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                      {item.subtitle}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-medium group-hover:text-[#00875F] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-slate-200/80 flex items-center justify-between text-sm font-medium">
                    <span>Read Technical Brief</span>
                    <ArrowRight className="w-4 h-4 text-[#00875F] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHero
        eyebrow={`Technology · ${subPage.subtitle}`}
        title={subPage.title}
        description={subPage.summary}
        breadcrumbs={[
          { label: 'Technology', to: '/technology' },
          { label: subPage.title },
        ]}
        image={subPage.image}
        metrics={subPage.metrics}
      />
      <SubNavBar items={SUB_NAV} />

      <section className="bg-white text-[#0A0F14] py-20 md:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {subPage.sections.map((sec, idx) => (
              <div
                key={sec.heading}
                className="rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8 sm:p-10"
              >
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                  0{idx + 1} / Technical Pillar
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-medium">
                  {sec.heading}
                </h2>
                <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">{sec.body}</p>
                <ul className="mt-6 space-y-3">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-[14px] text-slate-700">
                      <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-[#00B37E]/12 text-[#00875F] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[2.8]" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#070B0E] text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-medium">
                Need validation reports or engineering documentation?
              </h3>
              <p className="text-sm text-slate-400 mt-1.5">
                Connect with our CNAS battery institute and overseas application engineers.
              </p>
            </div>
            <Link
              to={`/contact?topic=${encodeURIComponent(subPage.title)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-6 py-3 text-sm font-semibold hover:bg-[#00D092] transition-colors shrink-0 self-start"
            >
              Contact Engineering
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
