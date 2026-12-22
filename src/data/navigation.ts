export interface NavSubItem {
  label: string
  description: string
  to: string
  badge?: string
}

export interface NavGroup {
  id: 'solutions' | 'technology' | 'products' | 'global' | 'company'
  label: string
  to: string
  summary: string
  ctaLabel: string
  items: NavSubItem[]
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'solutions',
    label: 'Solutions',
    to: '/solutions',
    summary: 'Purpose-engineered LiFePO₄ power systems tailored for high-duty mobility and stationary energy.',
    ctaLabel: 'View all solutions',
    items: [
      {
        label: 'Industrial Vehicles',
        description: '24V–80V drop-in lithium packs for forklifts, reach trucks & AGVs',
        to: '/solutions/industrial-vehicles',
        badge: 'Top 3 CN',
      },
      {
        label: 'Heavy-Duty Machinery',
        description: 'High-rate Short Blade packs for loaders, mining trucks & excavators',
        to: '/solutions/heavy-machinery',
      },
      {
        label: 'Marine Propulsion',
        description: 'Up to 1,000V DC electric & hybrid vessel battery architectures',
        to: '/solutions/marine-propulsion',
        badge: 'CCS · DNV',
      },
      {
        label: 'Energy Storage (ESS)',
        description: '200 kWh liquid-cooled C&I cabinets, telecom & microgrids',
        to: '/solutions/energy-storage',
      },
    ],
  },
  {
    id: 'technology',
    label: 'Technology',
    to: '/technology',
    summary: 'Full vertical integration from tabless Short Blade cell chemistry to cloud-connected turnkey systems.',
    ctaLabel: 'Explore R&D platform',
    items: [
      {
        label: 'Vertical Integration',
        description: 'End-to-end Cell → Module → BMS → PACK → System architecture',
        to: '/technology/vertical-integration',
      },
      {
        label: 'Short Blade Tabless LFP',
        description: 'Full-tab aluminum prismatic cells with +50% overcurrent capacity',
        to: '/technology/short-blade',
        badge: 'TÜV',
      },
      {
        label: 'Smart BMS & Thermal',
        description: 'Master-Slave BMS, dual-blade liquid cooling & active protection',
        to: '/technology/bms-thermal',
      },
      {
        label: '5G Smart Manufacturing',
        description: 'CNAS-accredited R&D labs & zero-carbon automated factories',
        to: '/technology/manufacturing',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    to: '/products',
    summary: 'Standardized, globally certified battery platforms across traction, marine, stationary, and cells.',
    ctaLabel: 'Browse full catalog',
    items: [
      {
        label: 'Yue Series',
        description: '4th-gen standardized modular forklift traction battery (IP67)',
        to: '/products/yue-series',
      },
      {
        label: 'Little King Kong',
        description: 'Ultra-compact 24V / 48V portable packs for pallet trucks',
        to: '/products/little-king-kong',
      },
      {
        label: 'Egret Marine Rack',
        description: 'CCS & DNV liquid-cooled standard marine drawer system',
        to: '/products/egret-marine',
        badge: 'CCS · DNV',
      },
      {
        label: 'Xuanwu Pack',
        description: 'Die-cast aluminum corrosion-resistant marine battery pack',
        to: '/products/xuanwu-marine',
      },
      {
        label: 'EIKTO Cube 200',
        description: '200 kWh all-in-one liquid-cooled C&I energy storage cabinet',
        to: '/products/ess-200kwh',
      },
      {
        label: 'Short Blade King',
        description: 'Flagship tabless LiFePO₄ prismatic industrial battery cell',
        to: '/products/short-blade-cell',
      },
    ],
  },
  {
    id: 'global',
    label: 'Global',
    to: '/global',
    summary: 'Four intelligent manufacturing bases in China supported by localized service hubs across three continents.',
    ctaLabel: 'View global network',
    items: [
      {
        label: 'Manufacturing Bases',
        description: 'Xuancheng HQ, Jianhu 12 GWh, Wuhu Marine & Jingxian Digital',
        to: '/global/manufacturing',
      },
      {
        label: 'Overseas Regional Hubs',
        description: 'Italy (Ekt Europe), Turkey (EKT Battery) & Brazil (Eikto Ltda.)',
        to: '/global/overseas',
        badge: '60+ Markets',
      },
      {
        label: 'Exhibitions & Events',
        description: 'LogiMAT, CeMAT Asia, CeMAT Russia & Fenatran highlights',
        to: '/global/exhibitions',
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    to: '/company',
    summary: 'Nearly two decades of electrochemical discipline powering industrial decarbonization worldwide.',
    ctaLabel: 'About EIKTO',
    items: [
      {
        label: 'About EIKTO',
        description: 'Corporate profile, institutional backing & market leadership',
        to: '/company/about',
      },
      {
        label: 'Corporate Heritage',
        description: 'Key growth milestones from Shenzhen (2006) to global expansion',
        to: '/company/heritage',
      },
      {
        label: 'Compliance & Safety',
        description: 'CCS, DNV, UL, CE, TÜV, UN38.3, IATF 16949 & ISO certifications',
        to: '/company/certifications',
      },
      {
        label: 'Sustainability & ESG',
        description: '5G zero-carbon production, cobalt-free LFP & circular safety',
        to: '/company/sustainability',
      },
    ],
  },
]
