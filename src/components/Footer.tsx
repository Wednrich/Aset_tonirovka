import React from 'react';
import { useTranslation } from './LanguageContext';
import { MessageSquare, Phone, MapPin, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  const handleNavClick = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: t.nav.home, id: '#home' },
    { label: t.nav.services, id: '#services' },
    { label: t.nav.gallery, id: '#gallery' },
    { label: t.nav.prices, id: '#prices' },
    { label: t.nav.reviews, id: '#reviews' },
    { label: t.nav.contacts, id: '#contacts' }
  ];

  return (
    <footer className="bg-neutral-950 text-white border-t border-white/5 py-16 transition-colors duration-300" style={{ backgroundColor: '#050505' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/5" id="footer-row">
          
          {/* Column 1: Branding Studio info - md:col-span-5 */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-[#F5C542] rounded-lg flex items-center justify-center text-black">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xl font-black tracking-tighter leading-none italic text-white">ASET</span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#F5C542] font-semibold leading-none mt-1">Тонировка</span>
              </div>
            </div>
            
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>

            <div className="flex items-center space-x-3 text-xs font-mono font-bold tracking-wider text-[#F5C542] uppercase">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F5C542] animate-pulse" />
              <span>Режим 24/7 в Аркалыке</span>
            </div>
          </div>

          {/* Column 2: Quick Links - md:col-span-3 */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-mono font-bold tracking-widest text-[#F5C542]">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.id}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className="text-sm text-neutral-400 hover:text-white transition-colors duration-200 block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Shortcuts - md:col-span-4 */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase font-mono font-bold tracking-widest text-[#F5C542]">
              {t.footer.contacts}
            </h4>
            
            <ul className="space-y-3">
              {/* Phone Dial */}
              <li className="flex items-start space-x-3 text-neutral-400">
                <Phone className="w-4 h-4 text-[#F5C542] flex-shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-semibold block text-neutral-500 uppercase font-mono">Звоните в любое время</span>
                  <a href="tel:+77073316782" className="text-sm font-bold text-white hover:text-[#F5C542] transition-colors mt-0.5 block">
                    {t.common.phone}
                  </a>
                </div>
              </li>

              {/* WhatsApp direct chat link */}
              <li className="flex items-start space-x-3 text-neutral-400">
                <MessageSquare className="w-4 h-4 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-semibold block text-neutral-500 uppercase font-mono">Чат в мессенджере</span>
                  <a href="https://wa.me/77073316782" target="_blank" rel="noreferrer" className="text-sm font-bold text-white hover:text-[#F5C542] transition-colors mt-0.5 block">
                    Написать в WhatsApp
                  </a>
                </div>
              </li>

              {/* Physical destination address */}
              <li className="flex items-start space-x-3 text-neutral-400">
                <MapPin className="w-4 h-4 text-[#F5C542] flex-shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-semibold block text-neutral-500 uppercase font-mono">Адрес центра детейлинга</span>
                  <p className="text-sm text-neutral-300 mt-0.5">
                    {t.common.city}, {t.common.address}
                  </p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Banner Copyright Section */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-neutral-500 font-mono font-bold uppercase tracking-wider gap-4 border-t border-white/5" id="footer-bottom-bar">
          <p>© 2026 ASET ТОНИРОВКА. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] animate-pulse"></span> ГАРАНТИЯ 1 ГОД</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]"></span> КОРЕЙСКИЕ ПЛЕНКИ</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]"></span> ЯПОНСКИЕ МАТЕРИАЛЫ</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
