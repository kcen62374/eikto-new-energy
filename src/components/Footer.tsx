import { Link } from 'react-router-dom'
import { CONTACT_INFO } from '../data/companyData'
import { EiktoLogo } from './EiktoLogo'

export function Footer() {
  return (
    <footer className="bg-[#05080B] text-slate-400 border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4">
            <Link to="/">
              <EiktoLogo variant="light" showTagline />
            </Link>
            <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-sm">
              {CONTACT_INFO.company} — full-chain LiFePO₄ power and energy storage solutions
              engineered for zero-emission industry worldwide.
            </p>
            <p className="mt-3 font-mono-tabular text-[11px] text-slate-500">
              {CONTACT_INFO.chineseName}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-200 mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-[13.5px]">
              <li><Link to="/solutions/industrial-vehicles" className="hover:text-white transition-colors">Industrial Vehicles</Link></li>
              <li><Link to="/solutions/heavy-machinery" className="hover:text-white transition-colors">Heavy-Duty Machinery</Link></li>
              <li><Link to="/solutions/marine-propulsion" className="hover:text-white transition-colors">Marine Propulsion</Link></li>
              <li><Link to="/solutions/energy-storage" className="hover:text-white transition-colors">Energy Storage (ESS)</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-200 mb-4">
              Technology
            </h4>
            <ul className="space-y-2.5 text-[13.5px]">
              <li><Link to="/technology/vertical-integration" className="hover:text-white transition-colors">Vertical Integration</Link></li>
              <li><Link to="/technology/short-blade" className="hover:text-white transition-colors">Short Blade LFP</Link></li>
              <li><Link to="/technology/bms-thermal" className="hover:text-white transition-colors">BMS &amp; Thermal</Link></li>
              <li><Link to="/technology/manufacturing" className="hover:text-white transition-colors">5G Smart Factory</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-200 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-[13.5px]">
              <li><Link to="/company/about" className="hover:text-white transition-colors">About EIKTO</Link></li>
              <li><Link to="/company/heritage" className="hover:text-white transition-colors">Corporate Heritage</Link></li>
              <li><Link to="/company/certifications" className="hover:text-white transition-colors">Compliance &amp; Safety</Link></li>
              <li><Link to="/company/sustainability" className="hover:text-white transition-colors">Sustainability &amp; ESG</Link></li>
              <li><Link to="/global" className="hover:text-white transition-colors">Global Hubs</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-200 mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.exportEmail}`}
                  className="hover:text-[#00B37E] transition-colors break-all"
                >
                  {CONTACT_INFO.exportEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.generalEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_INFO.generalEmail}
                </a>
              </li>
              <li className="font-mono-tabular">{CONTACT_INFO.phone}</li>
              <li>
                <Link to="/contact" className="text-[#00D695] hover:text-white transition-colors">
                  Inquiry Form →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-slate-500">
          <p>© {new Date().getFullYear()} {CONTACT_INFO.company}. All rights reserved.</p>
          <p className="font-mono-tabular">CCS · DNV · UL · CE · TÜV · IATF 16949</p>
        </div>
      </div>
    </footer>
  )
}
