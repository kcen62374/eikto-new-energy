import { Link, useLocation } from 'react-router-dom'

export interface SubNavItem {
  label: string
  to: string
}

interface SubNavBarProps {
  items: SubNavItem[]
}

export function SubNavBar({ items }: SubNavBarProps) {
  const { pathname } = useLocation()

  return (
    <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 overflow-x-auto">
        <nav className="flex items-center gap-1 min-w-max" aria-label="Section sub-navigation">
          {items.map((item) => {
            const active = pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative px-4 py-4 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[#0A0F14]'
                    : 'text-slate-500 hover:text-[#0A0F14]'
                }`}
              >
                {item.label}
                {active ? (
                  <span className="absolute bottom-0 inset-x-3 h-[2px] bg-[#00B37E]" />
                ) : null}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
