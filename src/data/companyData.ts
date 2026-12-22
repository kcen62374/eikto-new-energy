export type SolutionId = 'forklift' | 'machinery' | 'marine' | 'ess'

export interface SolutionItem {
  id: SolutionId
  index: string
  title: string
  subtitle: string
  description: string
  image: string
  imageAlt: string
  highlights: { label: string; value: string }[]
  features: string[]
  ctaLabel: string
}

export interface ProductSpec {
  id: string
  name: string
  series: string
  category: 'Traction' | 'Marine' | 'ESS' | 'Cells'
  voltage: string
  capacity: string
  highlight: string
  description: string
  certifications: string[]
  specs: { label: string; value: string }[]
}

export interface TechLayer {
  step: string
  title: string
  shortLabel: string
  headline: string
  description: string
  metrics: { label: string; value: string }[]
}

export interface GlobalHub {
  id: string
  region: 'China' | 'Europe' | 'Eurasia' | 'South America'
  name: string
  entity: string
  location: string
  role: string
  description: string
  highlight: string
}

export interface Milestone {
  year: string
  title: string
  description: string
}

export interface CertificationItem {
  code: string
  name: string
  scope: string
}

export const HERO_METRICS = [
  { value: '2006', label: 'Founded Heritage' },
  { value: '151+', label: 'Core Patents' },
  { value: '12 GWh', label: 'Planned Capacity' },
  { value: 'CCS & DNV', label: 'Marine Approvals' },
  { value: '60+', label: 'Export Markets' },
]

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'forklift',
    index: '01',
    title: 'Industrial Vehicles',
    subtitle: 'Forklifts, Reach Trucks, AGVs & Intralogistics',
    description:
      'Ranked among China’s top three industrial forklift lithium battery suppliers. Engineered as drop-in LiFePO₄ power systems with optional ballast-matched steel trays, rapid opportunity charging, and seamless CANopen integration.',
    image: './images/forklift.jpg',
    imageAlt: 'Electric counterbalance forklift operating in a minimalist high-bay automated warehouse',
    highlights: [
      { label: 'Voltage Range', value: '24V – 80V+' },
      { label: 'Cycle Life', value: '≥ 3,500 Cycles' },
      { label: 'Protection', value: 'IP54 / IP67' },
    ],
    features: [
      '4th-gen Yue Series standardized modular pack cuts part count by 15% and boosts assembly efficiency by 25%',
      'Direct compatibility with ZAPI, Curtis, and major global OEM controllers (CAN / CANopen / RS485)',
      'Zero-maintenance opportunity charging eliminates battery swapping rooms and acid hazards',
      'Optional active heating modules engineered for sub-zero cold-storage logistics down to -20°C',
    ],
    ctaLabel: 'Specify Traction Pack',
  },
  {
    id: 'machinery',
    index: '02',
    title: 'Heavy-Duty Machinery',
    subtitle: 'Mining Trucks, Wheel Loaders, Excavators & Tractors',
    description:
      'Built around EIKTO’s proprietary Short Blade tabless LFP prismatic cells to withstand extreme shock, high-rate regenerative braking, and continuous duty cycles in quarries, ports, and construction sites.',
    image: './images/machinery.jpg',
    imageAlt: 'Modern electric heavy-duty wheel loader positioned at a clean quarry ridge at dawn',
    highlights: [
      { label: 'Overcurrent Gain', value: '+50% Tabless' },
      { label: 'Thermal Control', value: 'Liquid Cooled' },
      { label: 'Operating Temp', value: '-20°C to 60°C' },
    ],
    features: [
      'Tabless Short Blade electrode architecture widens current pathways for lower internal resistance and heat rise',
      'Reinforced automotive-grade vibration and impact chassis engineered for off-road haulage',
      'High-voltage architecture supporting rapid megawatt and dual-gun depot charging workflows',
      'Intelligent cloud telematics for real-time fleet health, SOC forecasting, and predictive diagnostics',
    ],
    ctaLabel: 'Discuss Heavy-Duty Spec',
  },
  {
    id: 'marine',
    index: '03',
    title: 'Marine Propulsion',
    subtitle: 'Electric Ferries, Yachts, Tugboats & Hybrid Vessels',
    description:
      'The first manufacturer in East China to obtain full-system China Classification Society (CCS) approval—covering cells, modules, BMS, and complete ESS—complemented by DNV Type Approval with non-propagation safety design.',
    image: './images/marine.jpg',
    imageAlt: 'Modern zero-emission electric passenger ferry gliding across calm coastal water at twilight',
    highlights: [
      { label: 'System Voltage', value: 'Up to 1,000V' },
      { label: 'Approvals', value: 'CCS & DNV' },
      { label: 'Configurations', value: 'Pure / Hybrid' },
    ],
    features: [
      'Compliant with DNV Pt.6 Ch.2 Sec.1 thermal runaway non-propagation safety requirements',
      'Egret liquid-cooled standard marine racks with snap-fit drawer modules for compact hull integration',
      'Proven across pure electric, oil-to-electric retrofit, methanol + lithium, and hydrogen + lithium vessels',
      'Multi-tier Master-Slave BMS with independent MMU monitoring and manual service disconnect (MSD)',
    ],
    ctaLabel: 'Explore Marine Systems',
  },
  {
    id: 'ess',
    index: '04',
    title: 'Energy Storage (ESS)',
    subtitle: 'C&I Liquid-Cooled Cabinets, Telecom & Microgrids',
    description:
      'High-efficiency stationary lithium systems engineered for peak shaving, renewable integration, 5G telecom backup, and industrial zero-carbon parks—anchored by 280Ah LFP cells and multi-layer active fire suppression.',
    image: './images/ess.jpg',
    imageAlt: 'Rows of minimalist liquid-cooled commercial energy storage cabinets beside a glass zero-carbon facility',
    highlights: [
      { label: 'Cabinet Rating', value: '200 kWh Class' },
      { label: 'Efficiency', value: '> 96% System' },
      { label: 'Cell Platform', value: '280Ah LFP' },
    ],
    features: [
      'Dual-blade liquid cooling maintains tight cell-to-cell temperature uniformity across ambient extremes',
      'Integrated two-stage perfluorohexanone clean-agent fire suppression for unmanned safety',
      'Modular all-in-one footprint scales effortlessly from 200 kWh C&I cabinets to ~2 MWh containerized blocks',
      'Grid-forming ready EMS interfaces supporting peak-valley arbitrage and islanded backup operation',
    ],
    ctaLabel: 'Configure ESS Project',
  },
]

export const VOLTAGE_MATRIX = [
  {
    voltage: '24V',
    nominal: '25.6V',
    capacities: '20Ah · 100Ah · 210Ah · 300Ah · 400Ah+',
    applications: 'Walkie pallet jacks, light stackers, AGVs / AMRs, compact warehouse vehicles',
    cycleLife: '≥ 3,500 cycles (80% DOD)',
    protocol: 'CAN / CANopen / RS485',
    protection: 'IP54 / IP67 (series dependent)',
    tempRange: 'Discharge -20°C to 60°C · Charge 0°C to 45°C',
  },
  {
    voltage: '48V',
    nominal: '51.2V / 53.7V',
    capacities: '200Ah · 270Ah · 350Ah · 400Ah · 450Ah · 560Ah+',
    applications: 'Mid-duty counterbalance forklifts, reach trucks, order pickers, multi-shift logistics',
    cycleLife: '≥ 3,500 – 4,000 cycles',
    protocol: 'CAN / CANopen / RS485 (ZAPI / Curtis)',
    protection: 'IP54 / IP67 (all-in-one packs)',
    tempRange: 'Discharge -20°C to 60°C · Optional cold heating',
  },
  {
    voltage: '80V',
    nominal: '76.8V / 83.2V',
    capacities: '150Ah · 300Ah · 400Ah · 560Ah · 600Ah+',
    applications: 'Heavy counterbalance forklifts (2.0 – 5.0t+), tow tractors, port handling equipment',
    cycleLife: '≥ 3,500 – 4,000 cycles',
    protocol: 'CAN / CANopen / RS485 + Cloud Telematics',
    protection: 'IP54 / IP67 heavy steel tray',
    tempRange: 'Discharge -20°C to 60°C · Active thermal option',
  },
]

export const TECH_LAYERS: TechLayer[] = [
  {
    step: '01',
    title: 'Short Blade Cell',
    shortLabel: 'Cell',
    headline: 'Tabless LFP prismatic architecture built for endurance.',
    description:
      'Engineered in-house with full-tab current collection at both ends of the electrode sheet, reducing internal resistance while increasing overcurrent capability by over 50%.',
    metrics: [
      { label: 'Overcurrent', value: '+50%' },
      { label: 'Chemistry', value: 'LiFePO₄' },
      { label: 'Safety Cert', value: 'TÜV / UL' },
    ],
  },
  {
    step: '02',
    title: 'Standardized Module',
    shortLabel: 'Module',
    headline: 'Yue Series modular architecture slashes complexity.',
    description:
      'Direct cell-to-module stacking eliminates redundant brackets and harnessing—delivering higher volumetric energy density, uniform airflow, and rapid automated assembly.',
    metrics: [
      { label: 'Part Reduction', value: '-15%' },
      { label: 'Assembly Speed', value: '+25%' },
      { label: 'Thermal Design', value: 'Air / Liquid' },
    ],
  },
  {
    step: '03',
    title: 'Master-Slave BMS',
    shortLabel: 'BMS',
    headline: 'Multi-tier intelligence with predictive protection.',
    description:
      'Automotive-grade monitoring across every cell group with redundant voltage and thermal sensing, real-time SOC/SOH estimation, and direct OEM controller handshaking.',
    metrics: [
      { label: 'Protocols', value: 'CAN / RS485' },
      { label: 'Cutoff Logic', value: 'Multi-Tier' },
      { label: 'Telematics', value: 'Cloud Ready' },
    ],
  },
  {
    step: '04',
    title: 'Structural PACK',
    shortLabel: 'PACK',
    headline: 'Mission-hardened enclosures up to IP67.',
    description:
      'From ballast-matched steel forklift trays and Xuanwu cast-aluminum marine housings to snap-fit Egret drawer racks engineered for harsh vibration and salt-spray environments.',
    metrics: [
      { label: 'Enclosure', value: 'IP67 Rated' },
      { label: 'Housing', value: 'Steel / Cast Al' },
      { label: 'Maintenance', value: 'Plug & Play' },
    ],
  },
  {
    step: '05',
    title: 'Turnkey System',
    shortLabel: 'System',
    headline: 'Up to 1,000V marine & MWh-scale stationary energy.',
    description:
      'Pre-integrated Power Distribution Units (PDUs), dual-blade liquid cooling loops, and perfluorohexanone clean-agent fire suppression—certified for global marine and grid deployment.',
    metrics: [
      { label: 'Marine Bus', value: '1,000V DC' },
      { label: 'ESS Efficiency', value: '> 96%' },
      { label: 'Fire System', value: 'Two-Stage' },
    ],
  },
]

export const PRODUCTS: ProductSpec[] = [
  {
    id: 'yue-series',
    name: 'Yue Series',
    series: '4th-Gen Standardized Traction Pack',
    category: 'Traction',
    voltage: '48V / 80V',
    capacity: '270Ah – 600Ah+',
    highlight: 'IP67 Standardized Architecture',
    description:
      'Engineered to overcome fragmentation in industrial forklift electrification with standardized internal modules, built-in airflow channels, and simplified global servicing.',
    certifications: ['CE', 'UL', 'UN38.3', 'IEC'],
    specs: [
      { label: 'Architecture', value: '4th-Gen Standardized Module' },
      { label: 'Component Reduction', value: '≈15% fewer parts' },
      { label: 'Assembly Efficiency', value: '+25% faster integration' },
      { label: 'Cooling Method', value: 'Integrated Forced Air' },
      { label: 'Ingress Protection', value: 'IP67 (select configs)' },
      { label: 'Cycle Life', value: '≥ 3,500 – 4,000 cycles' },
    ],
  },
  {
    id: 'little-king-kong',
    name: 'Little King Kong',
    series: 'Compact Material Handling Series',
    category: 'Traction',
    voltage: '24V / 48V',
    capacity: '20Ah – 30Ah',
    highlight: 'Ultra-Compact Plug-In Design',
    description:
      'Lightweight, portable lithium replacement series crafted for electric pallet trucks, compact warehouse movers, and light intralogistics equipment.',
    certifications: ['CE', 'UN38.3', 'SDS'],
    specs: [
      { label: 'Voltage Options', value: '24V / 48V' },
      { label: 'Standard Capacities', value: '24V 20Ah / 25Ah / 30Ah · 48V 20Ah' },
      { label: 'Chemistry', value: 'LiFePO₄ Prismatic' },
      { label: 'Charging', value: 'Fast Opportunity Charge' },
      { label: 'Weight Profile', value: 'Ultra-lightweight portable' },
      { label: 'BMS Features', value: 'Real-time protection & auto-sleep' },
    ],
  },
  {
    id: 'egret-marine',
    name: 'Egret Marine Rack',
    series: 'Liquid-Cooled Standard Marine System',
    category: 'Marine',
    voltage: 'Up to 1,000V DC',
    capacity: 'Modular 280Ah Cells',
    highlight: 'CCS & DNV Non-Propagation',
    description:
      'Modular marine battery rack utilizing smart-buckle drawer assembly for effortless installation aboard electric ferries, passenger cruisers, and hybrid workboats.',
    certifications: ['CCS', 'DNV', 'IEC'],
    specs: [
      { label: 'Classification', value: 'CCS Full System & DNV Type Approval' },
      { label: 'Safety Standard', value: 'DNV Pt.6 Ch.2 Sec.1 Non-Propagation' },
      { label: 'Thermal Control', value: 'Precision Liquid Cooling' },
      { label: 'Mechanical Format', value: 'Drawer-style snap-fit module' },
      { label: 'System Bus', value: 'Scalable up to 1,000V via PDU' },
      { label: 'BMS Architecture', value: 'Master-Slave + MMU + MSD' },
    ],
  },
  {
    id: 'xuanwu-marine',
    name: 'Xuanwu Pack',
    series: 'Cast-Aluminum Marine Battery Pack',
    category: 'Marine',
    voltage: 'Custom High / Low Voltage',
    capacity: 'Project Tailored',
    highlight: 'Heavy-Duty Corrosion Shield',
    description:
      'Die-cast aluminum marine enclosure built for exposed decks, inland cargo vessels, port tugboats, and demanding coastal environments requiring maximum watertightness.',
    certifications: ['CCS', 'UN38.3'],
    specs: [
      { label: 'Enclosure', value: 'Integrated Cast Aluminum' },
      { label: 'Use Cases', value: 'Tugboats, Cargo, Patrol, Retrofits' },
      { label: 'Propulsion Modes', value: 'Pure EV / Hybrid / Methanol-Li' },
      { label: 'Corrosion Grade', value: 'Marine Salt-Spray Resistant' },
      { label: 'Safety Tier', value: 'Cell-to-Pack Thermal Isolation' },
      { label: 'Integration', value: 'CANbus Marine Telemetry' },
    ],
  },
  {
    id: 'ess-200kwh',
    name: 'EIKTO Cube 200',
    series: 'Liquid-Cooled All-in-One ESS Cabinet',
    category: 'ESS',
    voltage: '400V AC Grid Tie',
    capacity: '200 kWh Class',
    highlight: '>96% System Efficiency',
    description:
      'Turnkey outdoor commercial and industrial energy storage cabinet combining Short Blade LFP cells, dual-blade liquid cooling, and two-stage clean-agent fire suppression.',
    certifications: ['CE', 'UN38.3', 'IEC'],
    specs: [
      { label: 'Nominal Energy', value: '200 kWh Class (scalable to ~2 MWh)' },
      { label: 'Conversion Efficiency', value: '> 96%' },
      { label: 'Cooling System', value: 'Dual-Blade Liquid Cooling' },
      { label: 'Fire Suppression', value: 'Two-Stage Perfluorohexanone' },
      { label: 'Cell Platform', value: 'Short Blade / 280Ah LFP' },
      { label: 'Applications', value: 'Peak Shaving, Solar+Storage, 5G' },
    ],
  },
  {
    id: 'short-blade-cell',
    name: 'Short Blade King',
    series: 'Tabless LFP Prismatic Cell',
    category: 'Cells',
    voltage: '3.2V Nominal',
    capacity: 'Up to 280Ah Class',
    highlight: '+50% Overcurrent Capacity',
    description:
      'Signature industrial-grade LFP prismatic cell with full-tab electrode architecture—powering heavy-duty construction machinery, traction packs, and utility ESS.',
    certifications: ['TÜV', 'UN38.3', 'UL'],
    specs: [
      { label: 'Format', value: 'Prismatic Short Blade (Aluminum Shell)' },
      { label: 'Structure', value: 'Full-Tab (Tabless) Design' },
      { label: 'Current Capability', value: '+50% overcurrent capacity' },
      { label: 'Thermal Behavior', value: 'Ultra-low temperature rise' },
      { label: 'Cell Chemistry', value: 'Lithium Iron Phosphate (LiFePO₄)' },
      { label: 'Manufacturing', value: '5G Zero-Carbon Automated Line' },
    ],
  },
]

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: 'xuancheng',
    region: 'China',
    name: 'Xuancheng Global HQ',
    entity: 'EIKTO New Energy Co., Ltd.',
    location: 'No. 998 Baocheng Rd, Xuancheng, Anhui',
    role: 'Headquarters · 5G Smart Factory · CNAS Institute',
    description:
      'Spanning 260 acres (~100,000 m² workshop) with RMB 1B+ cumulative investment, housing global R&D, CNAS-accredited testing laboratories, and automated traction battery manufacturing.',
    highlight: '260 Acres · 5G Zero-Carbon',
  },
  {
    id: 'jianhu',
    region: 'China',
    name: 'Jianhu Cell & ESS Base',
    entity: 'Jiangsu EIKTO New Energy Technology Co., Ltd.',
    location: 'Jianhu / Yancheng, Jiangsu',
    role: 'Short Blade Cells · ESS Cabinets',
    description:
      'Large-scale zero-carbon manufacturing hub engineered for high-throughput Short Blade industrial cells, modular packs, and liquid-cooled commercial energy storage systems.',
    highlight: '12 GWh Planned Scale',
  },
  {
    id: 'wuhu',
    region: 'China',
    name: 'Wuhu Marine Base',
    entity: 'EIKTO Marine Power Division',
    location: 'Wuhu, Anhui (Yangtze River Corridor)',
    role: 'CCS / DNV Marine Battery Production',
    description:
      'Dedicated marine propulsion assembly base positioned along the Yangtze River corridor to supply electric ferries, cargo vessels, tugboats, and international shipbuilders.',
    highlight: 'Dedicated Marine Line',
  },
  {
    id: 'jingxian',
    region: 'China',
    name: 'Jingxian Digital Base',
    entity: 'Jingxian EIKTO New Energy Co., Ltd.',
    location: 'Jingxian, Anhui',
    role: 'Consumer & Digital Li-Ion Cells',
    description:
      'Continuing EIKTO’s founding 2006 heritage in precision 3C digital and intelligent terminal lithium-ion batteries with high-consistency automated lines.',
    highlight: '2006 Heritage Line',
  },
  {
    id: 'italy',
    region: 'Europe',
    name: 'European Hub — Italy',
    entity: 'Ekt Europe S.r.l.',
    location: 'Italy · Southern Europe',
    role: 'Regional Distribution & Technical Support',
    description:
      'Anchors European market access across intralogistics and industrial utility vehicles, supporting OEM deployments, local service, and showcases at LogiMAT Stuttgart.',
    highlight: 'EU Direct Access',
  },
  {
    id: 'turkey',
    region: 'Eurasia',
    name: 'Eurasian Hub — Turkey',
    entity: 'EKT Battery / EIKTO Turkey',
    location: 'Antalya & Key Industrial Corridors, Turkey',
    role: 'Local PACK Operations · Regional Sales',
    description:
      'Delivers localized traction, marine, and stationary energy storage solutions bridging Europe, the Mediterranean, and Middle Eastern heavy-equipment markets.',
    highlight: 'Localized PACK Support',
  },
  {
    id: 'brazil',
    region: 'South America',
    name: 'South America Hub — Brazil',
    entity: 'Eikto Battery Co. Ltda.',
    location: 'Laguna, Santa Catarina, Brazil',
    role: 'Latin American Logistics & Service',
    description:
      'Serves fast-growing electrification demand across South American ports, warehousing, and commercial transport—active exhibitor at Fenatran.',
    highlight: 'LATAM Regional Hub',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  { code: 'CCS', name: 'China Classification Society', scope: 'Full-system marine approval (cell, module, BMS, ESS)' },
  { code: 'DNV', name: 'Det Norske Veritas', scope: 'Marine ESS Type Approval · Non-propagation design' },
  { code: 'UL', name: 'UL Safety Standards', scope: 'North American industrial & traction compliance' },
  { code: 'CE', name: 'Conformité Européenne', scope: 'European Union health, safety & EMC directives' },
  { code: 'TÜV', name: 'TÜV Rheinland', scope: 'Independent cell safety & Short Blade verification' },
  { code: 'UN38.3', name: 'UN Transport Testing', scope: 'Certified safe global air & maritime lithium shipping' },
  { code: 'IATF 16949', name: 'Automotive Quality', scope: 'Zero-defect automotive-grade manufacturing QMS' },
  { code: 'ISO 9001 / 14001 / 45001', name: 'Integrated Management', scope: 'Quality, environmental & occupational safety' },
]

export const OEM_PARTNERS = [
  'LINDE',
  'TOYOTA',
  'HYSTER',
  'JUNGHEINRICH',
  'HELI',
  'EP EQUIPMENT',
  'LONKING',
  'LIUGONG',
]

export const MILESTONES: Milestone[] = [
  {
    year: '2006',
    title: 'Founded in Shenzhen',
    description:
      'Established as Shenzhen EIKTO Technology Co., Ltd., building deep electrochemical expertise in 3C digital lithium batteries for major domestic brands.',
  },
  {
    year: '2016',
    title: 'Strategic Move to Xuancheng HQ',
    description:
      'Transitioned from consumer electronics to industrial traction power with the launch of Anhui EIKTO Battery Co., Ltd. in Xuancheng Economic & Technological Development Zone.',
  },
  {
    year: '2018',
    title: 'East China’s First Full CCS Approval',
    description:
      'Earned full-system China Classification Society certification spanning cells, modules, BMS, and packs—unlocking commercial electric ship propulsion.',
  },
  {
    year: '2022',
    title: 'Jianhu 12 GWh & Wuhu Marine Expansion',
    description:
      'Scaled intelligent zero-carbon manufacturing with a 12 GWh Short Blade cell and ESS base in Jiangsu plus a dedicated marine power facility in Wuhu.',
  },
  {
    year: '2024',
    title: 'RMB 400M Series B & Global Hubs',
    description:
      'Closed RMB 400M Series B financing backed by China Galaxy Investment and Hefei Industry Investment Group; achieved RMB 1.056B revenue while accelerating Italy, Turkey, and Brazil operations.',
  },
  {
    year: '2025',
    title: 'Rebranded as EIKTO New Energy Co., Ltd.',
    description:
      'Completed joint-stock transformation and global corporate renaming to reflect full-chain industrial traction, marine propulsion, and stationary ESS leadership.',
  },
]

export const EXHIBITIONS = [
  { name: 'LogiMAT', location: 'Stuttgart, Germany', focus: 'Intralogistics & Forklift Traction' },
  { name: 'CeMAT Asia', location: 'Shanghai, China', focus: '5th-Gen Industrial Lithium Systems' },
  { name: 'CeMAT Russia', location: 'Moscow, Russia', focus: 'Regional Material Handling Partnerships' },
  { name: 'Fenatran', location: 'São Paulo, Brazil', focus: 'South American Commercial Electrification' },
]

export const CONTACT_INFO = {
  company: 'EIKTO New Energy Co., Ltd.',
  chineseName: '益佳通新能源股份有限公司',
  generalEmail: 'info@eikto.com',
  exportEmail: 'export@eikto-tech.com',
  phone: '+86 400-088-0158',
  hours: 'Mon – Fri · 08:00 – 17:00 CST (UTC+8)',
  address: 'No. 998 Baocheng Road, Economic & Technological Development Zone, Xuancheng, Anhui Province, China',
}
