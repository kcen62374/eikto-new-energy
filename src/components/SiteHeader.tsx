import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { EiktoLogo } from './EiktoLogo'
import { NAV_GROUPS, type NavGroup } from '../data/navigation'

export function SiteHeader() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<NavGroup['id'] | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const closeTimerRef = useRef<number | null>(null)

  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [pathname])

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleEnter = (id: NavGroup['id']) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setOpenMenu(id)
  }

  const handleLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null)
    }, 150)
  }

  const activeGroup = NAV_GROUPS.find((g) => g.id === openMenu) ?? null
  const solidHeader = !isHome || scrolled || openMenu !== null || mobileOpen

  return (
    <header
      onMouseLeave={handleLeave}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#070B0E]/96 backdrop-blur-xl border-b border-white/10'
          : 'bg-gradient-to-b from-[#070B0E]/82 to-transparent'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between gap-6">
        <Link
          to="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B37E] rounded-md shrink-0"
        >
          <EiktoLogo variant="light" showTagline />
        </Link>

        {/* Desktop Level-1 Navigation */}
        <nav className="hidden lg:flex items-center gap-1 h-full" aria-label="Primary Navigation">
          {NAV_GROUPS.map((group) => {
            const isActiveRoute =
              pathname === group.to || pathname.startsWith(`${group.to}/`)
            const isOpen = openMenu === group.id

            return (
              <div
                key={group.id}
                onMouseEnter={() => handleEnter(group.id)}
                className="relative h-full flex items-center"
              >
                <Link
                  to={group.to}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-medium transition-colors rounded-md ${
                    isActiveRoute || isOpen
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#00B37E]' : ''
                    }`}
                  />
                </Link>
                {isActiveRoute ? (
                  <span className="pointer-events-none absolute bottom-0 inset-x-4 h-[2px] bg-[#00B37E]" />
                ) : null}
              </div>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#070B0E] px-5 py-2.5 text-[13px] font-medium hover:bg-[#00B37E] hover:text-[#04110C] transition-colors"
          >
            Request Quote
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Level-2 Mega Menu Panel */}
      {activeGroup ? (
        <div
          onMouseEnter={() => handleEnter(activeGroup.id)}
          className="hidden lg:block absolute inset-x-0 top-[72px] bg-[#0B1116] border-b border-white/12 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.75)]"
        >
          <div className="max-w-[1380px] mx-auto px-6 md:px-10 py-9 grid grid-cols-12 gap-10">
            {/* Left Overview Column */}
            <div className="col-span-4 pr-6 border-r border-white/10 flex flex-col justify-between">
              <div>
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#00B37E]">
                  {activeGroup.label}
                </span>
                <h3 className="mt-2.5 font-display text-2xl font-medium text-white">
                  {activeGroup.label} Overview
                </h3>
                <p className="mt-3 text-[13.5px] text-slate-400 leading-relaxed">
                  {activeGroup.summary}
                </p>
              </div>
              <Link
                to={activeGroup.to}
                className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-[#00D695] hover:text-white transition-colors"
              >
                {activeGroup.ctaLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right Level-2 Sub-Items Grid */}
            <div
              className={`col-span-8 grid gap-3 ${
                activeGroup.items.length >= 6
                  ? 'grid-cols-3'
                  : 'grid-cols-2'
              }`}
            >
              {activeGroup.items.map((sub) => {
                const subActive = pathname === sub.to
                return (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    className={`group rounded-xl border p-4 transition-all ${
                      subActive
                        ? 'border-[#00B37E]/60 bg-[#00B37E]/[0.08]'
                        : 'border-white/[0.06] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[15px] font-medium text-white group-hover:text-[#00D695] transition-colors">
                        {sub.label}
                      </span>
                      {sub.badge ? (
                        <span className="font-mono-tabular text-[9.5px] uppercase tracking-[0.12em] text-[#00D695] bg-[#00B37E]/12 border border-[#00B37E]/25 rounded-full px-2 py-0.5 shrink-0">
                          {sub.badge}
                        </span>
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#00D695] transition-colors shrink-0" />
                      )}
                    </div>
                    <p className="mt-1.5 text-[12.5px] text-slate-400 leading-snug">
                      {sub.description}
                    </p>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile Drawer with Accordion Level-2 Navigation */}
      {mobileOpen ? (
        <div className="lg:hidden bg-[#070B0E] border-t border-white/10 max-h-[calc(100vh-72px)] overflow-y-auto">
          <div className="px-6 py-5 space-y-1">
            <Link
              to="/"
              className={`block py-3 text-[15px] font-medium border-b border-white/10 ${
                isHome ? 'text-[#00B37E]' : 'text-white'
              }`}
            >
              Home
            </Link>
            {NAV_GROUPS.map((group) => {
              const expanded = mobileExpanded === group.id
              return (
                <div key={group.id} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : group.id)}
                    className="w-full py-3 flex items-center justify-between text-[15px] font-medium text-white cursor-pointer"
                    aria-expanded={expanded}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        expanded ? 'rotate-180 text-[#00B37E]' : ''
                      }`}
                    />
                  </button>
                  {expanded ? (
                    <div className="pb-4 pl-3 space-y-2.5">
                      <Link
                        to={group.to}
                        className="block text-[13px] font-medium text-[#00D695] py-1"
                      >
                        {group.ctaLabel} →
                      </Link>
                      {group.items.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="block py-1.5"
                        >
                          <div className="text-[14px] text-slate-200">{sub.label}</div>
                          <div className="text-[12px] text-slate-500 mt-0.5">{sub.description}</div>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            })}
            <Link
              to="/contact"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00B37E] text-[#04110C] px-5 py-3.5 text-sm font-semibold"
            >
              Request Quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  )
}
