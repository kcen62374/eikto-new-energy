# EIKTO New Energy — Global Corporate Website

English international corporate website for **EIKTO New Energy Co., Ltd.** (`益佳通新能源股份有限公司`), engineered for clean, minimalist presentation and instant **GitHub Pages** deployment.

## Stack

- React 19 + TypeScript
- Vite 6 (`base: './'` for subpath-safe GitHub Pages hosting)
- Tailwind CSS v4
- Lucide Icons

## Sections

- **Hero** — Brand positioning, key metrics (Est. 2006, 151+ patents, 12 GWh capacity, CCS & DNV, 60+ export markets)
- **Solutions** — Interactive tabs for Industrial Vehicles, Heavy-Duty Machinery, Marine Propulsion, and Energy Storage (ESS), plus interactive 24V / 48V / 80V traction voltage specs
- **Technology** — 5-layer vertical integration explorer (Cell → Module → BMS → PACK → System)
- **Products** — Filterable product catalog with interactive Technical Overview modal (`Yue Series`, `Little King Kong`, `Egret Marine Rack`, `Xuanwu Pack`, `EIKTO Cube 200`, `Short Blade King`)
- **Global Footprint** — 4 China manufacturing bases + localized hubs in Italy, Turkey, and Brazil
- **Compliance & Partners** — OEM partner marquee and global certifications (`CCS`, `DNV`, `UL`, `CE`, `TÜV`, `UN38.3`, `IATF 16949`, `ISO`)
- **Heritage** — Milestones (2006–2025), corporate credentials, and global exhibitions
- **Contact / RFQ** — Validated inquiry brief with prefilled `mailto:` dispatch to `export@eikto-tech.com`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output is generated in `dist/`.

## Deploy via GitHub Pages

1. Push this repository to GitHub with default branch `main`.
2. In repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` builds and publishes automatically on every push to `main`.
