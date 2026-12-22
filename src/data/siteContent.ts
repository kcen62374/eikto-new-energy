import type { SolutionId } from './companyData'

export interface SolutionDetail {
  id: SolutionId
  slug: string
  relatedProductIds: string[]
  heroTagline: string
  challenges: { title: string; detail: string }[]
  advantages: { metric: string; label: string; detail: string }[]
  architectureSteps: { step: string; title: string; detail: string }[]
  useCases: string[]
}

export const SOLUTION_DETAILS: Record<SolutionId, SolutionDetail> = {
  forklift: {
    id: 'forklift',
    slug: 'industrial-vehicles',
    relatedProductIds: ['yue-series', 'little-king-kong', 'short-blade-cell'],
    heroTagline: 'Drop-in lithium electrification engineered for multi-shift warehouses and intralogistics fleets.',
    challenges: [
      {
        title: 'Multi-Shift Downtime',
        detail: 'Lead-acid fleets require 8-hour charging, 8-hour cooling, and dedicated battery swapping rooms that consume valuable warehouse footprint.',
      },
      {
        title: 'Fragmented Pack Formats',
        detail: 'Hundreds of custom compartment geometries drive up lead times, maintenance inventory, and total lifecycle ownership cost.',
      },
      {
        title: 'Cold-Chain Performance Loss',
        detail: 'Standard batteries suffer sharp capacity drop and charging restrictions inside sub-zero food logistics and cold-storage depots.',
      },
    ],
    advantages: [
      { metric: '≥ 3,500', label: 'Cycle Life', detail: 'Long-service LiFePO₄ cells retaining ~70–80% capacity across heavy warehouse cycles.' },
      { metric: '-15%', label: 'Part Count', detail: 'Yue Series 4th-gen standardized modular structure simplifies servicing globally.' },
      { metric: '+25%', label: 'Assembly Speed', detail: 'Direct cell-to-module stacking slashes OEM integration and fulfillment lead time.' },
      { metric: 'IP67', label: 'Enclosure Grade', detail: 'All-in-one sealed options engineered for wash-down and outdoor yard operations.' },
    ],
    architectureSteps: [
      { step: '01', title: 'Compartment & Ballast Fit', detail: 'Custom heavy-steel tray dimensions and counterweight ballast mirror OEM lead-acid specifications.' },
      { step: '02', title: 'CANopen Handshaking', detail: 'Direct communication with ZAPI, Curtis, and global forklift controllers for SOC, fault, and derating signals.' },
      { step: '03', title: 'Opportunity Charging', detail: 'Top up during 15–30 minute operator breaks with zero memory effect and zero acid gassing.' },
      { step: '04', title: 'Cold-Storage Heating', detail: 'Optional integrated active heating pads maintain safe fast charging in -20°C facilities.' },
    ],
    useCases: [
      'Counterbalance Forklifts (1.5t – 5.0t+)',
      'High-Bay Reach Trucks & Order Pickers',
      'Walkie Pallet Jacks & Compact Stackers',
      'Autonomous Mobile Robots (AGV / AMR)',
      'Port & Airport Electric Tow Tractors',
      'Sub-Zero Cold-Chain Distribution Hubs',
    ],
  },
  machinery: {
    id: 'machinery',
    slug: 'heavy-machinery',
    relatedProductIds: ['short-blade-cell', 'yue-series'],
    heroTagline: 'Extreme-duty Short Blade lithium systems powering zero-emission quarries, ports, and construction sites.',
    challenges: [
      {
        title: 'Severe Shock & Vibration',
        detail: 'Off-road haulage and quarry loading subject battery enclosures to continuous multi-axis impact beyond passenger-EV norms.',
      },
      {
        title: 'High-Rate Peak Currents',
        detail: 'Hydraulic lifting surges and steep downhill regeneration demand low-resistance cells capable of handling high C-rate cycling.',
      },
      {
        title: 'Thermal Stability in Harsh Climates',
        detail: 'Extended summer shifts in open-pit sites require uniform thermal dissipation to prevent accelerated aging or derating.',
      },
    ],
    advantages: [
      { metric: '+50%', label: 'Overcurrent Gain', detail: 'Full-tab Short Blade electrode architecture widens current collection paths.' },
      { metric: '-20°C–60°C', label: 'Thermal Envelope', detail: 'Engineered for high-altitude mines, desert quarries, and winter construction sites.' },
      { metric: 'Liquid', label: 'Active Cooling', detail: 'Precision coolant plates stabilize pack temperatures under continuous high-power discharge.' },
      { metric: 'Cloud', label: 'Fleet Telematics', detail: 'Real-time remote monitoring for SOH prediction, fault diagnostics, and energy scheduling.' },
    ],
    architectureSteps: [
      { step: '01', title: 'Tabless Short Blade Cells', detail: 'Full-tab prismatic LFP cells drastically lower internal resistance and local hot spots.' },
      { step: '02', title: 'Reinforced Structural Frame', detail: 'High-rigidity mechanical housing validated against harsh off-road vibration profiles.' },
      { step: '03', title: 'High-Voltage Distribution', detail: 'Scalable HV bus supporting rapid dual-gun depot and opportunity charging.' },
      { step: '04', title: 'Predictive Fleet BMS', detail: 'Continuous cell-level voltage/temperature telemetry streamed to fleet management platforms.' },
    ],
    useCases: [
      'Electric Wheel Loaders (3t – 6t+)',
      'Wide-Body Electric Mining Dump Trucks',
      'Zero-Emission Excavators & Skid Steers',
      'Port Terminal Reach Stackers & Tractors',
      'Concrete Mixers & Specialty Municipal Vehicles',
      'Heavy-Duty Agricultural Tractors',
    ],
  },
  marine: {
    id: 'marine',
    slug: 'marine-propulsion',
    relatedProductIds: ['egret-marine', 'xuanwu-marine', 'short-blade-cell'],
    heroTagline: 'CCS & DNV type-approved marine energy storage systems built for silent, zero-emission waterways.',
    challenges: [
      {
        title: 'Stringent Maritime Classification',
        detail: 'Commercial passenger vessels, ferries, and tugboats require rigorous third-party approval across cell, module, BMS, and system levels.',
      },
      {
        title: 'Zero Thermal Propagation Mandate',
        detail: 'Confined hull battery rooms demand verified cell-to-cell isolation preventing any thermal event from cascading.',
      },
      {
        title: 'Salt-Spray & Tight Hull Geometry',
        detail: 'Coastal humidity and constrained machinery spaces require corrosion-resistant housings with modular service access.',
      },
    ],
    advantages: [
      { metric: 'CCS', label: 'Full-System First', detail: 'East China’s first manufacturer approved across cell, module, BMS, and complete marine ESS.' },
      { metric: 'DNV', label: 'Type Approval', detail: 'Meets DNV Pt.6 Ch.2 Sec.1 Non-Propagation Design safety requirements.' },
      { metric: '1,000V', label: 'Scalable DC Bus', detail: 'Modular rack strings connect through high-reliability marine PDUs.' },
      { metric: '4 Modes', label: 'Energy Flexibility', detail: 'Proven across pure EV, oil-to-electric retrofit, methanol-Li, and hydrogen-Li ships.' },
    ],
    architectureSteps: [
      { step: '01', title: 'Cell & Module Containment', detail: 'Thermal barrier isolation prevents cell-to-cell runaway propagation per DNV criteria.' },
      { step: '02', title: 'Snap-Fit Rack Integration', detail: 'Egret liquid-cooled drawer modules simplify cramped hull installation and maintenance.' },
      { step: '03', title: 'Master-Slave Marine BMS', detail: 'Independent MMU monitoring, redundant CANbus telemetry, and manual service disconnect (MSD).' },
      { step: '04', title: 'Class Witness Testing', detail: 'Full engineering dossier and factory acceptance testing supporting CCS, DNV, and shipbuilder sign-off.' },
    ],
    useCases: [
      'Pure-Electric Passenger Ferries & Sightseeing Boats',
      'Coastal & Inland Waterway Cargo Vessels',
      'Port Harbor Tugboats & Workboats',
      'Hybrid Methanol + Lithium Ro-Ro Ships',
      'Hydrogen Fuel Cell + Lithium Hybrid Craft',
      'Luxury Electric Yachts & Outboard Propulsion',
    ],
  },
  ess: {
    id: 'ess',
    slug: 'energy-storage',
    relatedProductIds: ['ess-200kwh', 'short-blade-cell'],
    heroTagline: 'High-efficiency liquid-cooled energy storage powering peak shaving, solar integration, and microgrids.',
    challenges: [
      {
        title: 'Thermal Imbalance & Degradation',
        detail: 'Uneven airflow across densely packed outdoor cabinets reduces round-trip efficiency and accelerates cell capacity fade.',
      },
      {
        title: 'Unmanned Fire Safety',
        detail: 'Commercial facilities, industrial parks, and telecom sites demand multi-layer proactive gas sensing and clean-agent suppression.',
      },
      {
        title: 'Deployment Scalability',
        detail: 'Projects need standardized building blocks that scale seamlessly from single C&I cabinets to multi-MWh industrial arrays.',
      },
    ],
    advantages: [
      { metric: '> 96%', label: 'System Efficiency', detail: 'Integrated power conversion and thermal engineering maximize delivered energy.' },
      { metric: '200 kWh', label: 'All-in-One Unit', detail: 'Outdoor liquid-cooled cabinet footprint simplifies permitting and site civil work.' },
      { metric: '280Ah', label: 'LFP Cell Platform', detail: 'Long-life industrial prismatic chemistry engineered for daily peak-valley cycling.' },
      { metric: '2-Stage', label: 'Fire Suppression', detail: 'Integrated perfluorohexanone clean-agent protection protects adjacent assets.' },
    ],
    architectureSteps: [
      { step: '01', title: 'Dual-Blade Liquid Cooling', detail: 'Maintains narrow cell-to-cell temperature delta across high-ambient outdoor deployments.' },
      { step: '02', title: 'Integrated Power & EMS', detail: 'Pre-wired PCS, thermal unit, and EMS controls enable rapid plug-and-commission installation.' },
      { step: '03', title: 'Multi-Tier Protection', detail: 'Electrical fusing, thermal sensing, and two-stage clean-agent suppression guard unattended sites.' },
      { step: '04', title: 'Modular Cluster Scaling', detail: 'Parallel cabinets expand cleanly from 200 kWh commercial units to ~2 MWh containerized blocks.' },
    ],
    useCases: [
      'Commercial & Industrial Peak Shaving',
      'Solar + Storage Zero-Carbon Factory Parks',
      '5G Telecom Base Station Backup Power',
      'EV Fast-Charging Depot Grid Buffering',
      'Islanded & Remote Industrial Microgrids',
      'Heavy-Duty Truck Battery Swapping Stations',
    ],
  },
}

export interface TechSubPage {
  slug: string
  title: string
  subtitle: string
  summary: string
  image: string
  metrics: { value: string; label: string }[]
  sections: { heading: string; body: string; bullets: string[] }[]
}

export const TECH_SUBPAGES: TechSubPage[] = [
  {
    slug: 'vertical-integration',
    title: 'Vertical Integration',
    subtitle: 'Cell → Module → BMS → PACK → System',
    summary: 'By designing and manufacturing every critical layer in-house, EIKTO ensures tighter safety margins, faster OEM customization, and predictable global supply.',
    image: './images/factory.jpg',
    metrics: [
      { value: '5 Layers', label: 'In-House Control' },
      { value: '151+', label: 'Core Patents' },
      { value: 'CNAS', label: 'Accredited Labs' },
      { value: 'IATF 16949', label: 'Quality Standard' },
    ],
    sections: [
      {
        heading: 'Unified Electrochemistry & Mechanical Engineering',
        body: 'Unlike pack-only integrators reliant on third-party cell roadmaps, EIKTO engineers cell geometry, tab current density, busbar layout, thermal channels, and BMS algorithms as a single cohesive system.',
        bullets: [
          'Shared thermal and electrical simulation models from single cell up to 1,000V vessel racks',
          'Shortened OEM development cycles for custom forklift trays and marine compartments',
          'Traceable manufacturing quality across cell formation, laser welding, and EOL testing',
        ],
      },
      {
        heading: 'Standardized Modularity at Global Scale',
        body: 'Our 4th-generation Yue Series architecture proves vertical integration pays off in serviceability—replacing dozens of bespoke assemblies with repeatable, globally serviceable building blocks.',
        bullets: [
          'Approximately 15% fewer structural components compared with conventional traction packs',
          '25% faster automated assembly and simplified global spare-parts logistics',
          'Consistent UL, CE, CCS, DNV, and UN38.3 compliance across derivative configurations',
        ],
      },
    ],
  },
  {
    slug: 'short-blade',
    title: 'Short Blade Tabless LFP',
    subtitle: 'Next-Generation Industrial Cell Architecture',
    summary: 'Engineered specifically for high-current industrial vehicles, heavy construction machinery, marine vessels, and long-life energy storage.',
    image: './images/hero.jpg',
    metrics: [
      { value: '+50%', label: 'Overcurrent Capacity' },
      { value: 'LiFePO₄', label: 'Cobalt-Free Safety' },
      { value: '280Ah', label: 'Large-Format Class' },
      { value: 'TÜV', label: 'Safety Verified' },
    ],
    sections: [
      {
        heading: 'Full-Tab Current Collection',
        body: 'Instead of narrow conventional tabs that concentrate current and heat, EIKTO leaves wide conductive margins across both ends of the electrode sheet—creating a broad, low-impedance pathway for electrons.',
        bullets: [
          'Significantly reduced internal ohmic resistance under heavy peak acceleration',
          'Lower cell temperature rise during rapid opportunity charging and regenerative braking',
          'Enhanced structural symmetry improves vibration resistance for off-road machinery',
        ],
      },
      {
        heading: 'Verified Safety Across Extreme Scenarios',
        body: 'Combined with intrinsic LiFePO₄ thermal stability, Short Blade cells undergo rigorous independent abuse, crush, nail-penetration, and maritime propagation verification.',
        bullets: [
          'TÜV Rheinland independent safety verification for industrial deployment',
          'Aluminum-shell prismatic casing engineered for precision laser sealing',
          'Platform foundation for Yue Series packs, heavy loaders, and Cube 200 ESS cabinets',
        ],
      },
    ],
  },
  {
    slug: 'bms-thermal',
    title: 'Smart BMS & Thermal',
    subtitle: 'Multi-Tier Intelligence & Active Conditioning',
    summary: 'Automotive-grade Master-Slave battery management paired with precision forced-air and dual-blade liquid cooling keeps fleets safe across -20°C to 60°C.',
    image: './images/ess.jpg',
    metrics: [
      { value: '3-Tier', label: 'Protection Logic' },
      { value: 'CAN / RS485', label: 'OEM Protocols' },
      { value: '-20°C–60°C', label: 'Operating Range' },
      { value: '> 96%', label: 'ESS Efficiency' },
    ],
    sections: [
      {
        heading: 'Master-Slave BMS & OEM Integration',
        body: 'Every traction, marine, and stationary system runs real-time monitoring via distributed Module Management Units (MMUs) reporting to a redundant master controller with hardware cutoff safeguards.',
        bullets: [
          'Seamless CAN / CANopen / RS485 integration with ZAPI, Curtis, and marine EMS platforms',
          'Dynamic SOC, SOH, and cell balancing algorithms maximize usable fleet lifespan',
          'Manual Service Disconnect (MSD) and multi-stage fault isolation for safe maintenance',
        ],
      },
      {
        heading: 'Thermal Precision & Fire Mitigation',
        body: 'Whether running continuous shifts in a tropical port, cold-storage logistics below freezing, or unattended outdoor C&I cabinets, EIKTO matches thermal architecture to mission duty.',
        bullets: [
          'Dual-blade liquid cooling maintains tight cell-to-cell temperature uniformity in ESS & marine racks',
          'Integrated forced-air channels in Yue Series packs reduce dust intrusion and hotspot formation',
          'Two-stage perfluorohexanone clean-agent fire suppression on Cube 200 liquid-cooled cabinets',
        ],
      },
    ],
  },
  {
    slug: 'manufacturing',
    title: '5G Smart Manufacturing',
    subtitle: 'Zero-Carbon Automation & CNAS Testing',
    summary: 'Anchored by a 260-acre 5G zero-carbon smart factory in Xuancheng and expanding toward 12 GWh planned capacity across the Yangtze River Delta.',
    image: './images/factory.jpg',
    metrics: [
      { value: '260 Acres', label: 'Xuancheng Campus' },
      { value: '100,000 m²', label: 'Workshop Area' },
      { value: '12 GWh', label: 'Planned Capacity' },
      { value: 'CNAS', label: 'Test Accreditation' },
    ],
    sections: [
      {
        heading: 'Digitalized Cell-to-Pack Lines',
        body: 'Industrial 5G connectivity links automated cell grading, precision laser welding, vision inspection, MES traceability, and automated aging chambers for consistent zero-defect production.',
        bullets: [
          'Full unit-level barcode genealogy from raw electrode lot to shipped battery pack',
          'Automotive-grade IATF 16949 process controls applied across industrial & marine lines',
          'Dedicated zero-carbon plant architecture aligning renewable power with efficient HVAC',
        ],
      },
      {
        heading: 'CNAS-Accredited Battery Research Institute',
        body: 'Our internal validation center simulates multi-year operational stress, salt-spray marine environments, shock/vibration profiles, and thermal runaway containment prior to mass production.',
        bullets: [
          'Electrical cycling, thermal shock, vibration, and IP67 ingress validation chambers',
          'Pre-compliance testing accelerating CCS, DNV, UL, CE, and UN38.3 certification cycles',
          'Collaborative engineering support for global OEM prototype trials',
        ],
      },
    ],
  },
]

export const ESG_PILLARS = [
  {
    index: '01',
    title: '5G Zero-Carbon Factories',
    description:
      'Designed around cleanroom energy optimization, digital MES yield improvement (reducing scrap), and renewable energy integration across our Xuancheng and Jianhu manufacturing campuses.',
  },
  {
    index: '02',
    title: 'Cobalt-Free LFP Chemistry',
    description:
      'Standardizing exclusively on Lithium Iron Phosphate (LiFePO₄) eliminates cobalt and nickel supply-chain risks while delivering superior thermal safety and 3,500–4,000+ cycle longevity.',
  },
  {
    index: '03',
    title: 'Displacing Industrial Diesel',
    description:
      'Every electric forklift, heavy-duty wheel loader, harbor tugboat, and passenger ferry powered by EIKTO eliminates tailpipe emissions, indoor fumes, engine oil waste, and urban noise pollution.',
  },
  {
    index: '04',
    title: 'Design for Circular Serviceability',
    description:
      'Standardized modular packs and snap-fit marine racks enable module-level repair rather than full-pack scrapping, simplifying second-life energy storage evaluation and end-of-life recycling.',
  },
]

export const CONTACT_FAQS = [
  {
    q: 'Can EIKTO customize battery tray dimensions and counterweight ballast for our forklift fleet?',
    a: 'Yes. We engineer custom heavy-steel enclosures and ballast profiles to drop directly into Toyota, Linde, Hyster, Jungheinrich, Heli, EP, and other OEM battery compartments without altering vehicle stability.',
  },
  {
    q: 'Which marine classification approvals do your vessel battery systems carry?',
    a: 'EIKTO holds full-system China Classification Society (CCS) certification (cell, module, BMS, and ESS) as well as DNV Type Approval complying with DNV Pt.6 Ch.2 Sec.1 Non-Propagation Design standards.',
  },
  {
    q: 'Do you support regional OEMs and distributors outside China?',
    a: 'Yes. Beyond direct export from China to 60+ countries, EIKTO maintains localized hubs in Italy (Ekt Europe S.r.l.), Turkey (EKT Battery), and Brazil (Eikto Battery Co. Ltda.) to support sales and field service.',
  },
  {
    q: 'How do I obtain full CAD drawings, UN38.3 reports, and formal pricing?',
    a: 'Submit your voltage, capacity, equipment model, and target region through the inquiry form or email export@eikto-tech.com. Our engineering team responds within 24 business hours.',
  },
]
