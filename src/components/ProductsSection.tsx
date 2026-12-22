import { useEffect, useState } from 'react'
import { ArrowUpRight, X, ShieldCheck } from 'lucide-react'
import { PRODUCTS, type ProductSpec } from '../data/companyData'
import { useInView } from '../hooks/useInView'

interface ProductsSectionProps {
  onRequestQuote: (topic: string) => void
}

const CATEGORIES = ['All', 'Traction', 'Marine', 'ESS', 'Cells'] as const
type CategoryFilter = (typeof CATEGORIES)[number]

export function ProductsSection({ onRequestQuote }: ProductsSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All')
  const [activeProduct, setActiveProduct] = useState<ProductSpec | null>(null)
  const { ref, isVisible } = useInView()

  const filtered =
    filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)

  useEffect(() => {
    if (!activeProduct) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProduct(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeProduct])

  return (
    <section id="products" className="bg-[#F6F8F9] text-[#0A0F14] py-24 md:py-32">
      <div
        ref={ref}
        className={`max-w-[1380px] mx-auto px-6 md:px-10 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-slate-200/90">
          <div className="max-w-2xl">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#00875F] font-medium">
              03 / Product Architecture
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
              Flagship battery series.
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter product categories"
          >
            {CATEGORIES.map((cat) => {
              const selected = cat === filter
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0A0F14] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-[#0A0F14]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <article
              key={product.id}
              onClick={() => setActiveProduct(product)}
              className="group rounded-2xl bg-white border border-slate-200/90 p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#00B37E]/60 hover:shadow-[0_20px_50px_-24px_rgba(10,15,20,0.16)] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    {product.category}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[#00875F] font-medium">
                    {product.highlight}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium text-[#0A0F14] group-hover:text-[#00875F] transition-colors">
                  {product.name}
                </h3>
                <p className="text-[13px] text-slate-500 mt-1">{product.series}</p>
                <p className="mt-4 text-[14px] text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-4 text-[13px]">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Voltage
                    </span>
                    <span className="font-mono-tabular font-medium text-[#0A0F14] mt-0.5 block">
                      {product.voltage}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Capacity
                    </span>
                    <span className="font-mono-tabular font-medium text-[#0A0F14] mt-0.5 block">
                      {product.capacity}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {product.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="font-mono-tabular text-[10px] text-slate-500 border border-slate-200 rounded px-1.5 py-0.5"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0A0F14] group-hover:text-[#00875F] transition-colors">
                    Specs
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Spec Sheet Modal */}
      {activeProduct ? (
        <div
          className="fixed inset-0 z-[70] bg-[#070B0E]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white text-[#0A0F14] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-7 py-6 bg-[#070B0E] text-white flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#00B37E]">
                  {activeProduct.category} · Technical Overview
                </span>
                <h3 id="product-modal-title" className="mt-2 font-display text-3xl font-medium">
                  {activeProduct.name}
                </h3>
                <p className="text-sm text-slate-400 mt-1">{activeProduct.series}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close specifications modal"
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-7 overflow-y-auto">
              <p className="text-[15px] text-slate-600 leading-relaxed">
                {activeProduct.description}
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 divide-y divide-slate-200">
                {activeProduct.specs.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-[14px]"
                  >
                    <span className="text-slate-500">{row.label}</span>
                    <span className="font-mono-tabular font-medium text-[#0A0F14] sm:text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00875F]" />
                <span className="text-xs font-medium text-slate-600 mr-1">Compliance:</span>
                {activeProduct.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="font-mono-tabular text-[11px] bg-emerald-50 text-[#00875F] border border-emerald-200/70 px-2.5 py-0.5 rounded-full"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="px-7 py-5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                Full CAD drawings &amp; test datasheets available upon engineering inquiry.
              </span>
              <button
                type="button"
                onClick={() => {
                  const name = `${activeProduct.name} (${activeProduct.series})`
                  setActiveProduct(null)
                  onRequestQuote(name)
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#0A0F14] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#00875F] transition-colors cursor-pointer"
              >
                Request Datasheet &amp; Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
