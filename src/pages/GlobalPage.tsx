import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Calendar, Factory, Globe2, MapPin } from 'lucide-react'
import { EXHIBITIONS, GLOBAL_HUBS } from '../data/companyData'
import { PageHero } from '../components/PageHero'
import { SubNavBar } from '../components/SubNavBar'

const SUB_NAV = [
  { label: 'Overview', to: '/global' },
  { label: 'Manufacturing Bases', to: '/global/manufacturing' },
  { label: 'Overseas Regional Hubs', to: '/global/overseas' },
  { label: 'Exhibitions & Events', to: '/global/exhibitions' },
]

export function GlobalPage() {
  const { tab } = useParams<{ tab?: string }>()
  const activeTab = tab === 'manufacturing' || tab === 'overseas' || tab === 'exhibitions' ? tab : 'overview'

  const chinaHubs = GLOBAL_HUBS.filter((h) => h.region === 'China')
  const overseasHubs = GLOBAL_HUBS.filter((h) => h.region !== 'China')

  useEffect(() => {
    const titles: Record<string, string> = {
      overview: 'Global Footprint — EIKTO New Energy',
      manufacturing: 'Manufacturing Bases — Global | EIKTO New Energy',
      overseas: 'Overseas Regional Hubs — Global | EIKTO New Energy',
      exhibitions: 'Exhibitions & Events — Global | EIKTO New Energy',
    }
    document.title = titles[activeTab]
  }, [activeTab])

  const breadcrumbs =
    activeTab === 'overview'
      ? [{ label: 'Global' }]
      : [
          { label: 'Global', to: '/global' },
          {
            label:
              activeTab === 'manufacturing'
                ? 'Manufacturing Bases'
                : activeTab === 'overseas'
                  ? 'Overseas Regional Hubs'
                  : 'Exhibitions & Events',
          },
        ]

  return (
    <>
      <PageHero
        eyebrow="Global Footprint"
        title={
          activeTab === 'manufacturing'
            ? 'Four specialized manufacturing bases.'
            : activeTab === 'overseas'
              ? 'Localized hubs across Europe, Eurasia & LATAM.'
              : activeTab === 'exhibitions'
                ? 'Connecting with global OEMs worldwide.'
                : 'Built in China. Engineered for global fleets.'
        }
        description="Four smart manufacturing campuses across the Yangtze River Delta linked directly to international sales, assembly, and technical support hubs in Italy, Turkey, and Brazil."
        breadcrumbs={breadcrumbs}
        image="./images/global-map.jpg"
        metrics={[
          { value: '4 Bases', label: 'China Manufacturing' },
          { value: '3 Hubs', label: 'Overseas Entities' },
          { value: '60+ Markets', label: 'Export Footprint' },
          { value: '12 GWh', label: 'Planned Scale' },
        ]}
      />
      <SubNavBar items={SUB_NAV} />

      {activeTab === 'overview' ? (
        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <div className="rounded-2xl overflow-hidden bg-[#070B0E] border border-slate-200 mb-14">
              <img
                src="./images/global-map.jpg"
                alt="Global network connecting East China, Italy, Turkey, and Brazil"
                className="w-full h-[300px] sm:h-[420px] object-cover"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                to="/global/manufacturing"
                className="group rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8 hover:bg-white hover:border-[#00B37E]/60 transition-all"
              >
                <Factory className="w-5 h-5 text-[#00875F]" />
                <h2 className="mt-4 font-display text-2xl font-medium group-hover:text-[#00875F] transition-colors">
                  Manufacturing Bases
                </h2>
                <p className="mt-2.5 text-[14px] text-slate-600 leading-relaxed">
                  Xuancheng Global HQ, Jianhu 12 GWh Cell &amp; ESS Base, Wuhu Marine Base, and
                  Jingxian Digital Base.
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                  View 4 bases <ArrowRight className="w-4 h-4 text-[#00875F]" />
                </div>
              </Link>

              <Link
                to="/global/overseas"
                className="group rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8 hover:bg-white hover:border-[#00B37E]/60 transition-all"
              >
                <Globe2 className="w-5 h-5 text-[#00875F]" />
                <h2 className="mt-4 font-display text-2xl font-medium group-hover:text-[#00875F] transition-colors">
                  Overseas Regional Hubs
                </h2>
                <p className="mt-2.5 text-[14px] text-slate-600 leading-relaxed">
                  Direct regional presence through Ekt Europe S.r.l. (Italy), EKT Battery (Turkey),
                  and Eikto Battery Co. Ltda. (Brazil).
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                  View 3 regional hubs <ArrowRight className="w-4 h-4 text-[#00875F]" />
                </div>
              </Link>

              <Link
                to="/global/exhibitions"
                className="group rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8 hover:bg-white hover:border-[#00B37E]/60 transition-all"
              >
                <Calendar className="w-5 h-5 text-[#00875F]" />
                <h2 className="mt-4 font-display text-2xl font-medium group-hover:text-[#00875F] transition-colors">
                  Exhibitions &amp; Events
                </h2>
                <p className="mt-2.5 text-[14px] text-slate-600 leading-relaxed">
                  Meet EIKTO engineering teams across LogiMAT Stuttgart, CeMAT Asia, CeMAT Russia,
                  and Fenatran São Paulo.
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                  View schedule <ArrowRight className="w-4 h-4 text-[#00875F]" />
                </div>
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {activeTab === 'manufacturing' ? (
        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {chinaHubs.map((hub) => (
              <div
                key={hub.id}
                className="rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#00875F] bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full">
                      {hub.highlight}
                    </span>
                    <MapPin className="w-4 h-4 text-slate-400" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-medium">{hub.name}</h2>
                  <p className="text-[13px] font-medium text-slate-500 mt-1">{hub.entity}</p>
                  <p className="text-[13px] text-slate-500 mt-1">{hub.location}</p>
                  <p className="mt-4 text-[14.5px] text-slate-600 leading-relaxed">
                    {hub.description}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-slate-200 text-[12px] font-mono-tabular uppercase tracking-[0.14em] text-slate-500">
                  {hub.role}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {activeTab === 'overseas' ? (
        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {overseasHubs.map((hub) => (
                <div
                  key={hub.id}
                  className="rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#00875F]">
                      {hub.region} · {hub.highlight}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-medium">{hub.name}</h2>
                    <div className="text-[13px] font-medium text-slate-700 mt-1">{hub.entity}</div>
                    <div className="text-[12.5px] text-slate-500 mt-1">{hub.location}</div>
                    <p className="mt-4 text-[14px] text-slate-600 leading-relaxed">
                      {hub.description}
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-[12px] text-slate-500">{hub.role}</span>
                    <Link
                      to={`/contact?topic=${encodeURIComponent(`Regional Partnership — ${hub.region}`)}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#00875F] shrink-0"
                    >
                      Inquire <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {activeTab === 'exhibitions' ? (
        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXHIBITIONS.map((show) => (
              <div
                key={show.name}
                className="rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-[#00875F]">
                    <Calendar className="w-3.5 h-3.5" />
                    Global Trade Exhibition
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-medium">{show.name}</h2>
                  <div className="text-sm font-medium text-slate-700 mt-1">{show.location}</div>
                  <p className="mt-3 text-[14.5px] text-slate-600 leading-relaxed">
                    Primary showcase focus: {show.focus}. Featuring live demonstrations of EIKTO
                    lithium traction packs, standardized modular architectures, and regional OEM
                    partnership programs.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-slate-200">
                  <Link
                    to={`/contact?topic=${encodeURIComponent(`Meeting Request — ${show.name}`)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0F14] hover:text-[#00875F] transition-colors"
                  >
                    Book an onsite engineering meeting <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
