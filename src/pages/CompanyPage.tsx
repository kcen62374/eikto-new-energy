import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Award, Building2, Leaf, TrendingUp } from 'lucide-react'
import { CERTIFICATIONS, CONTACT_INFO, MILESTONES, OEM_PARTNERS } from '../data/companyData'
import { ESG_PILLARS } from '../data/siteContent'
import { PageHero } from '../components/PageHero'
import { SubNavBar } from '../components/SubNavBar'

const SUB_NAV = [
  { label: 'About EIKTO', to: '/company/about' },
  { label: 'Corporate Heritage', to: '/company/heritage' },
  { label: 'Compliance & Safety', to: '/company/certifications' },
  { label: 'Sustainability & ESG', to: '/company/sustainability' },
]

export function CompanyPage() {
  const { tab } = useParams<{ tab?: string }>()
  const activeTab =
    tab === 'heritage' || tab === 'certifications' || tab === 'sustainability' ? tab : 'about'

  useEffect(() => {
    const titles: Record<string, string> = {
      about: 'About EIKTO — Company | EIKTO New Energy',
      heritage: 'Corporate Heritage — Company | EIKTO New Energy',
      certifications: 'Compliance & Safety — Company | EIKTO New Energy',
      sustainability: 'Sustainability & ESG — Company | EIKTO New Energy',
    }
    document.title = titles[activeTab]
  }, [activeTab])

  const labelMap: Record<string, string> = {
    about: 'About EIKTO',
    heritage: 'Corporate Heritage',
    certifications: 'Compliance & Safety',
    sustainability: 'Sustainability & ESG',
  }

  return (
    <>
      <PageHero
        eyebrow="Company"
        title={
          activeTab === 'heritage'
            ? 'Nearly two decades of battery discipline.'
            : activeTab === 'certifications'
              ? 'Certified to the world’s strictest standards.'
              : activeTab === 'sustainability'
                ? 'Decarbonizing heavy industry by design.'
                : 'Engineering reliable clean power since 2006.'
        }
        description={
          activeTab === 'certifications'
            ? 'Every traction, marine, and stationary energy storage system undergoes independent classification, safety, transport, and automotive-grade quality audits.'
            : activeTab === 'sustainability'
              ? 'Zero-carbon smart factories, cobalt-free LiFePO₄ chemistry, and modular circular serviceability anchor EIKTO’s environmental mission.'
              : `${CONTACT_INFO.company} (${CONTACT_INFO.chineseName}) is a full-chain lithium battery developer and intelligent manufacturer powering global electrification.`
        }
        breadcrumbs={[
          { label: 'Company', to: '/company' },
          { label: labelMap[activeTab] },
        ]}
        metrics={[
          { value: '2006', label: 'Founded' },
          { value: 'RMB 1.06B', label: '2024 Revenue' },
          { value: 'RMB 400M', label: 'Series B Round' },
          { value: '700–1,000+', label: 'Global Team' },
        ]}
      />
      <SubNavBar items={SUB_NAV} />

      {activeTab === 'about' ? (
        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-5 text-[15.5px] text-slate-600 leading-relaxed">
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0A0F14]">
                  From Shenzhen origins to global industrial leadership.
                </h2>
                <p>
                  Originally established in August 2006 as Shenzhen EIKTO Technology Co., Ltd.,
                  EIKTO spent its first decade mastering precision 3C digital lithium batteries. In
                  2016, the company relocated its headquarters to Xuancheng Economic &amp;
                  Technological Development Zone in Anhui, strategically pivoting into industrial
                  traction, marine propulsion, and stationary energy storage.
                </p>
                <p>
                  Today, operating as <strong>{CONTACT_INFO.company}</strong> following its 2025
                  joint-stock transformation, EIKTO ranks among China’s top three industrial
                  forklift lithium battery suppliers and pioneered East China’s first full-system
                  CCS marine lithium certification.
                </p>
                <p>
                  In 2024, EIKTO closed an RMB 400M Series B financing round backed by China Galaxy
                  Investment, Hefei Industry Investment Group, Hubei High-Tech Investment, and
                  regional strategic funds—accelerating global expansion across Europe, Eurasia,
                  and South America.
                </p>

                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    to="/company/heritage"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0A0F14] text-white px-6 py-3 text-sm font-medium hover:bg-[#00875F] transition-colors"
                  >
                    View Milestones Timeline <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/company/certifications"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-medium hover:border-[#0A0F14] transition-colors"
                  >
                    Safety Certifications
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl bg-[#F6F8F9] border border-slate-200 p-6 flex items-start gap-4">
                  <TrendingUp className="w-5 h-5 text-[#00875F] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-display text-lg font-medium">Market Recognition</div>
                    <p className="text-[13.5px] text-slate-600 mt-1">
                      Top 3 in China for industrial forklift lithium battery market share; products
                      shipped to 60+ countries and regions.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F6F8F9] border border-slate-200 p-6 flex items-start gap-4">
                  <Building2 className="w-5 h-5 text-[#00875F] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-display text-lg font-medium">National Honors</div>
                    <p className="text-[13.5px] text-slate-600 mt-1">
                      National High-Tech Enterprise · National Specialized &amp; Sophisticated
                      “Little Giant” · Chair Unit, Yangtze River Delta G60 New Energy Alliance.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F6F8F9] border border-slate-200 p-6 flex items-start gap-4">
                  <Leaf className="w-5 h-5 text-[#00875F] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-display text-lg font-medium">OEM Ecosystem</div>
                    <p className="text-[13.5px] text-slate-600 mt-1">
                      Integrated across global leaders including {OEM_PARTNERS.join(', ')}.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {activeTab === 'heritage' ? (
        <section className="bg-[#F6F8F9] text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1000px] mx-auto px-6 md:px-10 space-y-5">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 flex flex-col sm:flex-row gap-4 sm:gap-10 hover:border-[#00B37E]/60 transition-colors"
              >
                <div className="sm:w-24 shrink-0">
                  <span className="font-display font-mono-tabular text-3xl font-semibold text-[#00875F]">
                    {item.year}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-2xl font-medium">{item.title}</h2>
                  <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {activeTab === 'certifications' ? (
        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="rounded-2xl border border-slate-200 bg-[#F6F8F9] p-7 hover:bg-white hover:border-[#00B37E]/60 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-mono-tabular text-xl font-semibold text-[#0A0F14]">
                    {cert.code}
                  </span>
                  <Award className="w-5 h-5 text-[#00875F]" />
                </div>
                <div className="text-[14px] font-medium text-slate-800 mt-3">{cert.name}</div>
                <p className="text-[13px] text-slate-600 mt-2 leading-relaxed">{cert.scope}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {activeTab === 'sustainability' ? (
        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ESG_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-2xl border border-slate-200 bg-[#F6F8F9] p-8"
                >
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                    ESG Pillar {pillar.index}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-medium">{pillar.title}</h2>
                  <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
