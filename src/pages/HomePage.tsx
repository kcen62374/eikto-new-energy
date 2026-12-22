import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Award, Globe2, Layers, ShieldCheck } from 'lucide-react'
import {
  CERTIFICATIONS,
  GLOBAL_HUBS,
  HERO_METRICS,
  MILESTONES,
  OEM_PARTNERS,
  PRODUCTS,
  SOLUTIONS,
  TECH_LAYERS,
} from '../data/companyData'
import { SOLUTION_DETAILS } from '../data/siteContent'
import { useEffect } from 'react'

export function HomePage() {
  useEffect(() => {
    document.title = 'EIKTO New Energy — Industrial, Marine & Energy Storage Lithium Systems'
  }, [])

  return (
    <>
      {/* 1. Full-Viewport Cinematic Hero */}
      <section className="relative min-h-[92vh] flex flex-col justify-between bg-[#070B0E] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="./images/hero.jpg"
            alt="EIKTO next-generation industrial LiFePO4 battery module"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(7,11,14,0.96) 0%, rgba(7,11,14,0.78) 46%, rgba(7,11,14,0.28) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,11,14,0.42) 0%, rgba(7,11,14,0) 35%, rgba(7,11,14,0.95) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-16 flex-1 flex items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00B37E]" />
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-slate-300">
                Cell-to-System LiFePO₄ Engineering · Est. 2006
              </span>
            </div>

            <h1 className="font-display text-[44px] sm:text-[60px] lg:text-[72px] font-medium leading-[1.03] tracking-[-0.035em] text-white">
              Powering the Next Era of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D695] via-[#00B37E] to-emerald-200">
                Zero-Emission
              </span>{' '}
              Industry.
            </h1>

            <p className="mt-7 text-lg sm:text-[19px] text-slate-300/90 font-light leading-relaxed max-w-xl">
              EIKTO New Energy delivers CCS &amp; DNV-certified lithium battery systems for
              industrial vehicles, heavy machinery, electric vessels, and commercial energy
              storage—trusted across more than 60 countries.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/solutions"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#00B37E] text-[#04110C] px-7 py-3.5 text-sm font-semibold hover:bg-[#00D092] transition-all"
              >
                Explore Solutions
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-md text-white px-7 py-3.5 text-sm font-medium hover:bg-white/10 hover:border-white/35 transition-all"
              >
                Product Catalog
              </Link>
            </div>
          </div>
        </div>

        {/* Hero KPI Bar */}
        <div className="relative z-10 border-t border-white/10 bg-[#070B0E]/70 backdrop-blur-md">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 py-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {HERO_METRICS.map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="font-display font-mono-tabular text-2xl sm:text-[26px] font-medium text-white tracking-tight">
                  {item.value}
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Solutions Gateway (4 Dedicated Pages) */}
      <section className="bg-white text-[#0A0F14] py-24 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-slate-200">
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00875F] font-medium">
                Solutions
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em]">
                Four core electrification domains.
              </h2>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0A0F14] hover:text-[#00875F] transition-colors shrink-0"
            >
              View Solutions Hub
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOLUTIONS.map((sol) => {
              const slug = SOLUTION_DETAILS[sol.id].slug
              return (
                <Link
                  key={sol.id}
                  to={`/solutions/${slug}`}
                  className="group relative rounded-2xl overflow-hidden bg-[#070B0E] text-white aspect-[16/10] flex flex-col justify-end p-7 sm:p-8"
                >
                  <img
                    src={sol.image}
                    alt={sol.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(7,11,14,0.12) 0%, rgba(7,11,14,0.88) 100%)',
                    }}
                  />
                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div>
                      <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00D695]">
                        {sol.index} · {sol.highlights[0].value}
                      </span>
                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium">
                        {sol.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-300 max-w-md">{sol.subtitle}</p>
                    </div>
                    <span className="shrink-0 w-10 h-10 rounded-full border border-white/25 bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-[#00B37E] group-hover:border-[#00B37E] group-hover:text-[#04110C] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Technology & R&D Preview */}
      <section className="bg-[#070B0E] text-white py-24 md:py-28 bg-arch-grid">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00B37E]">
                <Layers className="w-3.5 h-3.5" />
                Technology Platform
              </div>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
                Cell to system, engineered under one roof.
              </h2>
              <p className="mt-5 text-[15px] text-slate-400 leading-relaxed">
                With 151+ core patents and CNAS-accredited laboratories, EIKTO controls
                electrochemistry, tabless Short Blade cells, Master-Slave BMS, thermal plates, and
                5G zero-carbon assembly.
              </p>

              <div className="mt-8 space-y-2.5">
                {TECH_LAYERS.map((layer) => (
                  <div
                    key={layer.step}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tabular text-[11px] text-[#00B37E]">
                        {layer.step}
                      </span>
                      <span className="font-display text-sm font-medium text-white">
                        {layer.title}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-slate-400">
                      {layer.metrics[0].value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-6 py-3 text-sm font-semibold hover:bg-[#00D092] transition-colors"
                >
                  Explore Technology
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/technology/short-blade"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  Short Blade LFP
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[16/10]">
                <img
                  src="./images/factory.jpg"
                  alt="Precision Short Blade LFP cells inside EIKTO smart factory"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(7,11,14,0) 40%, rgba(7,11,14,0.8) 100%)',
                  }}
                />
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#00D695]">
                      Xuancheng &amp; Jianhu Bases
                    </div>
                    <div className="font-display text-xl sm:text-2xl font-medium text-white mt-1">
                      5G Zero-Carbon Intelligent Manufacturing
                    </div>
                  </div>
                  <Link
                    to="/technology/manufacturing"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/25 backdrop-blur-md px-4 py-2 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                  >
                    Factory Tour
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Products Strip */}
      <section className="bg-[#F6F8F9] text-[#0A0F14] py-24 md:py-28">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00875F] font-medium">
                Products
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em]">
                Flagship battery series.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0A0F14] hover:text-[#00875F] transition-colors"
            >
              Browse All 6 Platforms
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.slice(0, 3).map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="group rounded-2xl bg-white border border-slate-200 p-7 flex flex-col justify-between hover:border-[#00B37E]/60 hover:shadow-[0_20px_50px_-24px_rgba(10,15,20,0.14)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                      {product.category}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#00875F] font-medium">
                      {product.highlight}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium group-hover:text-[#00875F] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-slate-500 mt-1">{product.series}</p>
                  <p className="mt-4 text-[14px] text-slate-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between text-[13px]">
                  <span className="font-mono-tabular font-medium text-[#0A0F14]">
                    {product.voltage} · {product.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#00875F]">
                    Specs
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Global & Trust Executive Snapshot */}
      <section className="bg-white text-[#0A0F14] py-24 md:py-28 border-t border-slate-200/70">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden bg-[#070B0E] border border-slate-200">
                <img
                  src="./images/global-map.jpg"
                  alt="EIKTO global network map connecting China, Italy, Turkey, and Brazil"
                  className="w-full h-[300px] sm:h-[360px] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00875F] font-medium">
                <Globe2 className="w-3.5 h-3.5" />
                Global Presence
              </span>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-[-0.03em] leading-[1.1]">
                Built in China. Supported worldwide.
              </h2>
              <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                Four specialized manufacturing bases across Anhui and Jiangsu link directly with
                regional hubs in Italy, Turkey, and Brazil—delivering localized service to more
                than 60 export markets.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {GLOBAL_HUBS.slice(0, 4).map((h) => (
                  <div key={h.id} className="rounded-xl bg-[#F6F8F9] border border-slate-200/80 p-4">
                    <div className="font-display text-base font-medium text-[#0A0F14]">{h.name}</div>
                    <div className="text-[12px] text-[#00875F] mt-0.5">{h.highlight}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/global"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A0F14] text-white px-6 py-3 text-sm font-medium hover:bg-[#00875F] transition-colors"
                >
                  Global Network
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/company/certifications"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 text-[#0A0F14] px-6 py-3 text-sm font-medium hover:border-[#0A0F14] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#00875F]" />
                  {CERTIFICATIONS.length} Core Certifications
                </Link>
              </div>
            </div>
          </div>

          {/* OEM Marquee */}
          <div className="mt-20 pt-14 border-t border-slate-200 overflow-hidden">
            <div className="text-center font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-slate-400 mb-8">
              Trusted Across Global Material Handling &amp; Engineering Fleets
            </div>
            <div className="relative overflow-hidden py-2">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />
              <div className="animate-marquee flex items-center gap-16 pr-16">
                {[...OEM_PARTNERS, ...OEM_PARTNERS].map((brand, idx) => (
                  <span
                    key={`${brand}-${idx}`}
                    className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-slate-300 hover:text-[#0A0F14] transition-colors whitespace-nowrap"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Heritage & CTA Band */}
      <section className="bg-[#070B0E] text-white py-20 border-t border-white/10">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00B37E]">
              <Award className="w-3.5 h-3.5" />
              {MILESTONES[0].year} – {MILESTONES[MILESTONES.length - 1].year} · EIKTO New Energy
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em]">
              Ready to specify your next electric fleet, vessel, or storage project?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-7 py-3.5 text-sm font-semibold hover:bg-[#00D092] transition-colors"
            >
              Request Technical Quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/company/heritage"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-7 py-3.5 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Our Heritage
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
