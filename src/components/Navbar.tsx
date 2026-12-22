import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { EiktoLogo } from './EiktoLogo'

const NAV_LINKS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Technology', href: '#technology' },
  { label: 'Products', href: '#products' },
  { label: 'Global', href: '#global' },
  { label: 'Heritage', href: '#heritage' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070B0E]/88 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-gradient-to-b from-[#070B0E]/75 to-transparent py-5'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
        <a href="#top" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B37E] rounded-md">
          <EiktoLogo variant="light" showTagline />
        </a>

        <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-[0.02em] text-slate-300 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#070B0E] px-5 py-2.5 text-[13px] font-medium hover:bg-[#00B37E] hover:text-[#04110C] transition-colors"
          >
            Request Quote
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden bg-[#070B0E]/96 backdrop-blur-2xl border-b border-white/10 mt-3">
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#00B37E] py-1.5 border-b border-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-5 py-3 text-sm font-semibold"
            >
              Request Quote
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
