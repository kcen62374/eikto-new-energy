interface EiktoLogoProps {
  variant?: 'light' | 'dark'
  showTagline?: boolean
}

export function EiktoLogo({ variant = 'light', showTagline = false }: EiktoLogoProps) {
  const primary = variant === 'light' ? '#F8FAFC' : '#0A0F14'
  const muted = variant === 'light' ? '#94A3B8' : '#64748B'

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          stroke={variant === 'light' ? 'rgba(255,255,255,0.16)' : 'rgba(10,15,20,0.14)'}
          strokeWidth="1.2"
          fill={variant === 'light' ? 'rgba(255,255,255,0.03)' : 'rgba(10,15,20,0.02)'}
        />
        <path
          d="M9 10H27V14H13.5V16H24.5V20H13.5V22H27V26H9V10Z"
          fill={primary}
        />
        <rect x="22" y="16" width="5" height="4" fill="#00B37E" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[17px] font-semibold tracking-[0.14em]"
          style={{ color: primary }}
        >
          EIKTO
        </span>
        {showTagline ? (
          <span
            className="font-mono-tabular text-[9px] tracking-[0.22em] uppercase mt-1"
            style={{ color: muted }}
          >
            New Energy
          </span>
        ) : null}
      </span>
    </span>
  )
}
