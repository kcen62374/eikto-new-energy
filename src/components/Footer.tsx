import { CONTACT_INFO } from '../data/companyData'
import { EiktoLogo } from './EiktoLogo'

export function Footer() {
  return (
    <footer className="bg-[#05080B] text-slate-400 border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <EiktoLogo variant="light" showTagline />
            <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-sm">
              {CONTACT_INFO.company} — full-chain LiFePO₄ power and energy storage solutions
              engineered for zero-emission industry worldwide.
            </p>
            <p className="mt-3 font-mono-tabular text-[11px] text-slate-500">
              {CONTACT_INFO.chineseName}
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-200 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  Solutions
                </a>
              </li>
              <li>
                <a href="#technology" className="hover:text-white transition-colors">
                  Technology
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#global" className="hover:text-white transition-colors">
                  Global Hubs
                </a>
              </li>
              <li>
                <a href="#heritage" className="hover:text-white transition-colors">
                  Heritage
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-200 mb-4">
              Global Hubs
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>Xuancheng, China (HQ)</li>
              <li>Jianhu, China (12 GWh)</li>
              <li>Wuhu, China (Marine)</li>
              <li>Italy · Ekt Europe S.r.l.</li>
              <li>Turkey · EKT Battery</li>
              <li>Brazil · Eikto Ltda.</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-slate-200 mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.exportEmail}`}
                  className="hover:text-[#00B37E] transition-colors"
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
