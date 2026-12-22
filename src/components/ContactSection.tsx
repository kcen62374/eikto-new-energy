import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { CONTACT_INFO } from '../data/companyData'
import { useInView } from '../hooks/useInView'

interface ContactSectionProps {
  prefilledTopic: string
}

export function ContactSection({ prefilledTopic }: ContactSectionProps) {
  const { ref, isVisible } = useInView()
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [interest, setInterest] = useState('Industrial Vehicles (Forklift / AGV)')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!prefilledTopic) return
    setInterest(prefilledTopic)
    setSubmitted(false)
  }, [prefilledTopic])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const mailtoHref = `mailto:${CONTACT_INFO.exportEmail}?subject=${encodeURIComponent(
    `[EIKTO Global Inquiry] ${interest} — ${company || name}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nSolution Interest: ${interest}\n\nProject Details:\n${message}`,
  )}`

  return (
    <section
      id="contact"
      className="relative bg-[#070B0E] text-white py-24 md:py-32 bg-arch-grid overflow-hidden"
    >
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-[520px] h-[520px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00B37E 0%, transparent 70%)' }}
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-[1380px] mx-auto px-6 md:px-10 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00B37E]">
              07 / International Inquiries
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
              Build your next electric platform with EIKTO.
            </h2>
            <p className="mt-5 text-[15px] text-slate-400 leading-relaxed max-w-md">
              Connect directly with our international sales and application engineering team for
              OEM customization, CAD integration, marine classification support, or distributor
              partnerships.
            </p>

            <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#00B37E]" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    International Sales
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.exportEmail}`}
                    className="text-[15px] font-medium text-white hover:text-[#00B37E] transition-colors"
                  >
                    {CONTACT_INFO.exportEmail}
                  </a>
                  <div className="text-[12.5px] text-slate-400 mt-0.5">
                    General: {CONTACT_INFO.generalEmail}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#00B37E]" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    Global Hotline
                  </div>
                  <div className="font-mono-tabular text-[15px] font-medium text-white">
                    {CONTACT_INFO.phone}
                  </div>
                  <div className="text-[12.5px] text-slate-400 mt-0.5">{CONTACT_INFO.hours}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#00B37E]" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    Global Headquarters
                  </div>
                  <div className="text-[14px] text-slate-300 leading-relaxed mt-0.5">
                    {CONTACT_INFO.address}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RFQ Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0C1217]/95 p-7 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <CheckCircle2 className="w-12 h-12 text-[#00B37E]" />
                  <h3 className="mt-5 font-display text-2xl sm:text-3xl font-medium text-white">
                    Inquiry prepared for our engineering team
                  </h3>
                  <p className="mt-3 text-sm text-slate-400 max-w-md leading-relaxed">
                    Thank you, {name || 'partner'}. Launch your email client below to dispatch
                    your structured specification brief directly to{' '}
                    <span className="text-white">{CONTACT_INFO.exportEmail}</span>.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-6 py-3 text-sm font-semibold hover:bg-[#00D092] transition-colors"
                    >
                      Send via Email Client
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-white/20 px-6 py-3 text-sm text-slate-300 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-2">
                    <h3 className="font-display text-xl font-medium text-white">
                      Request Technical Consultation / Quote
                    </h3>
                    <span className="font-mono-tabular text-[11px] text-slate-500">
                      Response &lt; 24h
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="rfq-name" className="block text-xs text-slate-400 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="rfq-name"
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-lg border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-company" className="block text-xs text-slate-400 mb-1.5">
                        Company / Organization *
                      </label>
                      <input
                        id="rfq-company"
                        required
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Global Material Handling GmbH"
                        className="w-full rounded-lg border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="rfq-email" className="block text-xs text-slate-400 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="rfq-email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-lg border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-interest" className="block text-xs text-slate-400 mb-1.5">
                        Solution Interest
                      </label>
                      <input
                        id="rfq-interest"
                        type="text"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        placeholder="Forklift / Marine / ESS / Cells"
                        className="w-full rounded-lg border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-message" className="block text-xs text-slate-400 mb-1.5">
                      Project Requirements (Voltage, Capacity, Quantity, Region)
                    </label>
                    <textarea
                      id="rfq-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Example: 80V 560Ah lithium traction packs for 3.5t electric counterbalance fleet in Europe..."
                      className="w-full rounded-lg border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00B37E] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-8 py-3.5 text-sm font-semibold hover:bg-[#00D092] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Prepare RFQ Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
