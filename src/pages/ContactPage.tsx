import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, CheckCircle2, ChevronDown, Mail, MapPin, Phone, Send } from 'lucide-react'
import { CONTACT_INFO, GLOBAL_HUBS } from '../data/companyData'
import { CONTACT_FAQS } from '../data/siteContent'
import { PageHero } from '../components/PageHero'

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topic') || 'Industrial Vehicles (Forklift / AGV)'

  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [region, setRegion] = useState('Europe')
  const [interest, setInterest] = useState(initialTopic)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    document.title = 'Contact & RFQ — EIKTO New Energy'
  }, [])

  useEffect(() => {
    const t = searchParams.get('topic')
    if (t) {
      setInterest(t)
      setSubmitted(false)
    }
  }, [searchParams])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const mailtoHref = `mailto:${CONTACT_INFO.exportEmail}?subject=${encodeURIComponent(
    `[EIKTO Global Inquiry] ${interest} — ${company || name}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nRegion: ${region}\nTopic: ${interest}\n\nProject Details:\n${message}`,
  )}`

  const overseasHubs = GLOBAL_HUBS.filter((h) => h.region !== 'China')

  return (
    <>
      <PageHero
        eyebrow="International Inquiries"
        title="Connect with our global engineering team."
        description="Request technical datasheets, CAD integration drawings, marine classification dossiers, OEM fleet pricing, or regional distributor terms."
        breadcrumbs={[{ label: 'Contact' }]}
        metrics={[
          { value: '< 24h', label: 'Inquiry Response' },
          { value: '60+ Markets', label: 'Export Coverage' },
          { value: '3 Hubs', label: 'Overseas Support' },
          { value: 'UTC+8', label: 'HQ Time Zone' },
        ]}
      />

      <section className="bg-[#F6F8F9] text-[#0A0F14] py-20 md:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 space-y-6">
              <h2 className="font-display text-2xl font-medium">Direct Channels</h2>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#00875F] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    International Sales
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.exportEmail}`}
                    className="text-[15px] font-medium text-[#0A0F14] hover:text-[#00875F] transition-colors"
                  >
                    {CONTACT_INFO.exportEmail}
                  </a>
                  <div className="text-[12.5px] text-slate-500 mt-0.5">
                    General: {CONTACT_INFO.generalEmail}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#00875F] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Global Hotline
                  </div>
                  <div className="font-mono-tabular text-[15px] font-medium">
                    {CONTACT_INFO.phone}
                  </div>
                  <div className="text-[12.5px] text-slate-500 mt-0.5">{CONTACT_INFO.hours}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#00875F] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Global Headquarters
                  </div>
                  <div className="text-[14px] text-slate-700 leading-relaxed mt-0.5">
                    {CONTACT_INFO.address}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-7">
              <h3 className="font-display text-lg font-medium mb-4">Regional Overseas Hubs</h3>
              <div className="space-y-4">
                {overseasHubs.map((hub) => (
                  <div key={hub.id} className="pb-4 border-b border-slate-100 last:border-b-0 last:pb-0">
                    <div className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#00875F]">
                      {hub.region}
                    </div>
                    <div className="font-medium text-[14.5px] text-[#0A0F14] mt-0.5">{hub.entity}</div>
                    <div className="text-[12.5px] text-slate-500 mt-0.5">{hub.location}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Structured RFQ Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#070B0E] text-white p-8 sm:p-10 shadow-xl">
              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <CheckCircle2 className="w-12 h-12 text-[#00B37E]" />
                  <h2 className="mt-5 font-display text-3xl font-medium">
                    Inquiry brief prepared
                  </h2>
                  <p className="mt-3 text-sm text-slate-400 max-w-md leading-relaxed">
                    Thank you, {name || 'partner'}. Launch your email client below to dispatch your
                    specification brief directly to{' '}
                    <span className="text-white">{CONTACT_INFO.exportEmail}</span>.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-7 py-3.5 text-sm font-semibold hover:bg-[#00D092] transition-colors"
                    >
                      Send via Email Client <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-white/20 px-6 py-3.5 text-sm text-slate-300 hover:text-white cursor-pointer"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-white/10 pb-4">
                    <h2 className="font-display text-2xl font-medium">
                      Request Technical Consultation / Quote
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Static preview mode prepares a structured mailto brief addressed directly to our export desk.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block text-xs text-slate-400 mb-1.5">Full Name *</label>
                      <input
                        id="c-name"
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-company" className="block text-xs text-slate-400 mb-1.5">Company *</label>
                      <input
                        id="c-company"
                        required
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Global Material Handling GmbH"
                        className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-email" className="block text-xs text-slate-400 mb-1.5">Work Email *</label>
                      <input
                        id="c-email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-region" className="block text-xs text-slate-400 mb-1.5">Region</label>
                      <select
                        id="c-region"
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="w-full rounded-lg border border-white/12 bg-[#0C1217] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00B37E]"
                      >
                        <option>Europe</option>
                        <option>North America</option>
                        <option>South America</option>
                        <option>Middle East &amp; Eurasia</option>
                        <option>Asia-Pacific</option>
                        <option>Africa</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-interest" className="block text-xs text-slate-400 mb-1.5">Solution / Product Topic</label>
                    <input
                      id="c-interest"
                      type="text"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00B37E]"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="block text-xs text-slate-400 mb-1.5">
                      Project Requirements (Voltage, Capacity, Quantity, Vessel/Truck Model)
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Example: 80V 560Ah lithium traction packs for 3.5t counterbalance fleet in Germany..."
                      className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-8 py-3.5 text-sm font-semibold hover:bg-[#00D092] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Prepare RFQ Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Procurement FAQ */}
      <section className="bg-white text-[#0A0F14] py-20 border-t border-slate-200">
        <div className="max-w-[960px] mx-auto px-6 md:px-10">
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00875F]">
            Procurement FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl font-medium mb-8">Frequently asked questions.</h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {CONTACT_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left font-display text-[17px] font-medium cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#00875F]' : ''
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <p className="pb-5 text-[14.5px] text-slate-600 leading-relaxed max-w-3xl">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
