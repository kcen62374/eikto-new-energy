import { useEffect } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { PRODUCTS } from '../data/companyData'
import { PageHero } from '../components/PageHero'
import { SubNavBar } from '../components/SubNavBar'

const SUB_NAV = [
  { label: 'All Products', to: '/products' },
  { label: 'Yue Series', to: '/products/yue-series' },
  { label: 'Little King Kong', to: '/products/little-king-kong' },
  { label: 'Egret Marine', to: '/products/egret-marine' },
  { label: 'Xuanwu Pack', to: '/products/xuanwu-marine' },
  { label: 'Cube 200 ESS', to: '/products/ess-200kwh' },
  { label: 'Short Blade King', to: '/products/short-blade-cell' },
]

const CATEGORIES = ['All', 'Traction', 'Marine', 'ESS', 'Cells'] as const

const PRODUCT_IMAGE_MAP: Record<string, string> = {
  'yue-series': './images/forklift.jpg',
  'little-king-kong': './images/forklift.jpg',
  'egret-marine': './images/marine.jpg',
  'xuanwu-marine': './images/marine.jpg',
  'ess-200kwh': './images/ess.jpg',
  'short-blade-cell': './images/factory.jpg',
}

export function ProductsPage() {
  const { id } = useParams<{ id?: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCat = searchParams.get('cat') || 'All'

  const product = id ? PRODUCTS.find((p) => p.id === id) : undefined

  useEffect(() => {
    document.title = product
      ? `${product.name} — Products | EIKTO New Energy`
      : 'Products — EIKTO New Energy'
  }, [product])

  // Dedicated Product Detail Page
  if (product) {
    const heroImg = PRODUCT_IMAGE_MAP[product.id] ?? './images/hero.jpg'
    const siblings = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3)

    return (
      <>
        <PageHero
          eyebrow={`${product.category} · Flagship Platform`}
          title={product.name}
          description={`${product.series} — ${product.description}`}
          breadcrumbs={[
            { label: 'Products', to: '/products' },
            { label: product.name },
          ]}
          image={heroImg}
          metrics={[
            { value: product.voltage, label: 'Voltage Class' },
            { value: product.capacity, label: 'Capacity Range' },
            { value: product.certifications.length + ' Certs', label: 'Global Compliance' },
            { value: 'LiFePO₄', label: 'Cell Chemistry' },
          ]}
        />
        <SubNavBar items={SUB_NAV} />

        <section className="bg-white text-[#0A0F14] py-20 md:py-24">
          <div className="max-w-[1380px] mx-auto px-6 md:px-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-[#0A0F14] mb-10 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Product Catalog
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#00875F]">
                  Technical Specifications
                </span>
                <h2 className="mt-2 font-display text-3xl font-medium">
                  Engineering Parameter Matrix
                </h2>

                <div className="mt-6 rounded-2xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
                  {product.specs.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-6 py-4 bg-white even:bg-[#F9FAFB]"
                    >
                      <span className="text-[14px] text-slate-500">{row.label}</span>
                      <span className="font-mono-tabular text-[14.5px] font-medium text-[#0A0F14] sm:text-right">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#00875F]" />
                  <span className="text-sm font-medium text-slate-700">Certifications:</span>
                  {product.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="font-mono-tabular text-[11px] bg-emerald-50 text-[#00875F] border border-emerald-200/80 px-3 py-1 rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10] mb-6">
                  <img
                    src={heroImg}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="rounded-2xl bg-[#070B0E] text-white p-7">
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#00B37E]">
                    {product.highlight}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-medium">
                    Request Datasheet &amp; CAD
                  </h3>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                    Share your fleet voltage, tray envelope, or vessel energy budget to receive a
                    formal engineering proposal and lead-time quote within 24 business hours.
                  </p>
                  <Link
                    to={`/contact?topic=${encodeURIComponent(`${product.name} (${product.series})`)}`}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-6 py-3.5 text-sm font-semibold hover:bg-[#00D092] transition-colors"
                  >
                    Request Quote for {product.name}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Sibling Products */}
            <div className="mt-20 pt-14 border-t border-slate-200">
              <h3 className="font-display text-2xl font-medium mb-7">Explore other platforms.</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {siblings.map((p) => (
                  <Link
                    key={p.id}
                    to={`/products/${p.id}`}
                    className="group rounded-2xl border border-slate-200 bg-[#F6F8F9] p-6 hover:bg-white hover:border-[#00B37E]/60 transition-all"
                  >
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#00875F]">
                      {p.category}
                    </span>
                    <div className="mt-2 font-display text-xl font-medium group-hover:text-[#00875F] transition-colors">
                      {p.name}
                    </div>
                    <div className="text-[13px] text-slate-500 mt-1">{p.series}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  // Product Catalog Overview Page
  const filtered =
    activeCat === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCat)

  return (
    <>
      <PageHero
        eyebrow="Product Catalog"
        title="Standardized platforms. Globally certified."
        description="Explore EIKTO’s flagship traction packs, marine battery systems, liquid-cooled ESS cabinets, and tabless Short Blade cells—click any platform for its full specification page."
        breadcrumbs={[{ label: 'Products' }]}
        image="./images/hero.jpg"
        metrics={[
          { value: '6 Series', label: 'Flagship Platforms' },
          { value: '20Ah–280Ah', label: 'Cell & Pack Range' },
          { value: 'Up to 1,000V', label: 'Marine Bus' },
          { value: 'IP67', label: 'Select Enclosures' },
        ]}
      />
      <SubNavBar items={SUB_NAV} />

      <section className="bg-[#F6F8F9] text-[#0A0F14] py-20 md:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const selected = cat === activeCat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      if (cat === 'All') {
                        setSearchParams({})
                      } else {
                        setSearchParams({ cat })
                      }
                    }}
                    className={`px-5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0A0F14] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
            <span className="font-mono-tabular text-xs text-slate-500">
              Showing {filtered.length} of {PRODUCTS.length} platforms
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <Link
                key={item.id}
                to={`/products/${item.id}`}
                className="group rounded-2xl bg-white border border-slate-200 p-7 flex flex-col justify-between hover:border-[#00B37E]/60 hover:shadow-[0_20px_50px_-24px_rgba(10,15,20,0.16)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#00875F] font-medium">
                      {item.highlight}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-medium group-hover:text-[#00875F] transition-colors">
                    {item.name}
                  </h2>
                  <p className="text-[13px] text-slate-500 mt-1">{item.series}</p>
                  <p className="mt-4 text-[14px] text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100">
                  <div className="grid grid-cols-2 gap-4 text-[13px]">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-400">Voltage</span>
                      <span className="font-mono-tabular font-medium mt-0.5 block">{item.voltage}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-400">Capacity</span>
                      <span className="font-mono-tabular font-medium mt-0.5 block">{item.capacity}</span>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {item.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="font-mono-tabular text-[10px] text-slate-500 border border-slate-200 rounded px-1.5 py-0.5"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0A0F14] group-hover:text-[#00875F]">
                      View Page <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
