# EIKTO New Energy — Global Corporate Website

Multi-page English corporate website for **EIKTO New Energy Co., Ltd.** (`益佳通新能源股份有限公司`), featuring two-level mega-menu navigation, dedicated pages for every Level-1 & Level-2 section, and automated **GitHub Pages** deployment.

## Live Site

- **URL:** https://kcen62374.github.io/eikto-new-energy/

## Information Architecture (Two-Level Navigation + Dedicated Pages)

| Level-1 | Overview Page | Dedicated Level-2 Sub-Pages |
| --- | --- | --- |
| **Solutions** | `#/solutions` | `industrial-vehicles` · `heavy-machinery` · `marine-propulsion` · `energy-storage` |
| **Technology** | `#/technology` | `vertical-integration` · `short-blade` · `bms-thermal` · `manufacturing` |
| **Products** | `#/products` | `yue-series` · `little-king-kong` · `egret-marine` · `xuanwu-marine` · `ess-200kwh` · `short-blade-cell` |
| **Global** | `#/global` | `manufacturing` · `overseas` · `exhibitions` |
| **Company** | `#/company` | `about` · `heritage` · `certifications` · `sustainability` |
| **Contact** | `#/contact` | Dedicated RFQ consultation page with prefill support & procurement FAQ |

## Stack

- React 19 + TypeScript + React Router (`HashRouter` for zero-404 GitHub Pages routing)
- Vite 6 (`base: './'`)
- Tailwind CSS v4
- Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
