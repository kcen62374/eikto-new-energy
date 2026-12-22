import { ArrowRight, ChevronDown } from 'lucide-react'
import { HERO_METRICS } from '../data/companyData'

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between bg-[#070B0E] text-white overflow-hidden"
    >
      {/* Background visual */}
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
              'linear-gradient(96deg, rgba(7,11,14,0.96) 0%, rgba(7,11,14,0.80) 46%, rgba(7,11,14,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,11,14,0.45) 0%, rgba(7,11,14,0) 35%, rgba(7,11,14,0.94) 100%)',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-14 flex-1 flex items-center">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B37E]" />
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-slate-300">
              Cell-to-System LiFePO₄ Engineering · Est. 2006
            </span>
          </div>

          <h1 className="font-display text-[44px] sm:text-[60px] lg:text-[74px] font-medium leading-[1.03] tracking-[-0.035em] text-white">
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
            <a
              href="#solutions"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#00B37E] text-[#04110C] px-7 py-3.5 text-sm font-semibold hover:bg-[#00D092] transition-all"
            >
              Explore Solutions
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-md text-white px-7 py-3.5 text-sm font-medium hover:bg-white/10 hover:border-white/35 transition-all"
            >
              Partner With Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom metrics bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#070B0E]/65 backdrop-blur-md">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 py-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center">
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
        <div className="hidden xl:flex justify-center pb-3">
          <a
            href="#solutions"
            aria-label="Scroll to solutions"
            className="text-slate-500 hover:text-[#00B37E] transition-colors"
          >
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}
