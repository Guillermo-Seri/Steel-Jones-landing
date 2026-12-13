import React, { useState } from 'react';
import { ChevronDown, Mail, MessageCircle, Globe2, Moon, Sun } from 'lucide-react';
import { Currency, FAQS, Language, SOCIAL_LINKS, UI_COPY } from '../data/content';
import type { Theme } from '../App';
import { BrandLogo, BrandWordmark } from './BrandLogo';

interface FooterSectionProps {
  lang: Language;
  currency: Currency;
  theme: Theme;
  onToggleLang: (lang: Language) => void;
  onToggleCurrency: (currency: Currency) => void;
  onToggleTheme: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  lang,
  currency,
  theme,
  onToggleLang,
  onToggleCurrency,
  onToggleTheme,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <footer className="bg-[#1C1B1A] dark:bg-[#0E0D0C] text-[#F7F5F0] border-t border-transparent dark:border-[#F2EFE9]/10 transition-colors duration-200">
      {/* Practical FAQ Accordion Band */}
      <div className="border-b border-[#F7F5F0]/12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-22 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium tracking-wide text-[#B5945B]">
              {UI_COPY.footer.faqEyebrow[lang]}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F7F5F0] leading-snug">
              {UI_COPY.footer.faqTitle[lang]}
            </h2>
            <p className="text-sm text-[#F7F5F0]/68 leading-relaxed pt-1 tracking-[0.01em]">
              {UI_COPY.footer.shippingNote[lang]}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#F7F5F0]/12 border-t border-b border-[#F7F5F0]/12">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 text-[#F7F5F0] hover:text-[#B5945B] transition-colors focus-visible:outline-2 focus-visible:outline-[#B5945B]"
                  >
                    <span className="font-serif text-lg tracking-[0.01em]">
                      {faq.question[lang]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#B5945B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm text-[#F7F5F0]/75 leading-[1.7] tracking-[0.01em]">
                      {faq.answer[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <a
            href="#inicio"
            className="inline-flex items-center gap-3.5"
          >
            <BrandLogo variant="on-dark" sizeClass="w-12 h-12" />
            <BrandWordmark variant="on-dark" className="text-xl sm:text-[23px] pt-0.5" />
          </a>
          <p className="text-sm text-[#F7F5F0]/70 leading-relaxed max-w-md tracking-[0.01em]">
            {UI_COPY.footer.atelierNote[lang]}
          </p>
          <p className="text-xs text-[#B5945B]">steele-jones.com.ar</p>
        </div>

        <div className="md:col-span-3 space-y-3.5">
          <p className="text-xs font-semibold text-[#F7F5F0]/90 tracking-wide">
            {UI_COPY.footer.navTitle[lang]}
          </p>
          <ul className="space-y-2.5 text-sm text-[#F7F5F0]/70">
            <li>
              <a href="#camperas" className="hover:text-[#F7F5F0] transition-colors">
                {UI_COPY.nav.jackets[lang]}
              </a>
            </li>
            <li>
              <a href="#sombreros" className="hover:text-[#F7F5F0] transition-colors">
                {UI_COPY.nav.hats[lang]}
              </a>
            </li>
            <li>
              <a href="#proceso" className="hover:text-[#F7F5F0] transition-colors">
                {UI_COPY.nav.process[lang]}
              </a>
            </li>
            <li>
              <a href="#configurador" className="hover:text-[#F7F5F0] transition-colors">
                {UI_COPY.nav.cta[lang]}
              </a>
            </li>
            <li>
              <a href="#nosotros" className="hover:text-[#F7F5F0] transition-colors">
                {UI_COPY.nav.about[lang]}
              </a>
            </li>
            <li>
              <a href="#clientes" className="hover:text-[#F7F5F0] transition-colors">
                {UI_COPY.nav.clients[lang]}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3.5">
          <p className="text-xs font-semibold text-[#F7F5F0]/90 tracking-wide">
            {UI_COPY.footer.contactTitle[lang]}
          </p>
          <ul className="space-y-2.5 text-sm text-[#F7F5F0]/72">
            <li>
              <a
                href="mailto:atelier@steele-jones.com.ar"
                className="inline-flex items-center gap-2.5 hover:text-[#F7F5F0] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
                <span>atelier@steele-jones.com.ar</span>
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/5491155550192"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#F7F5F0] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
                <span>WhatsApp Atelier · +54 9 11 5555-0192</span>
              </a>
            </li>
            <li>
              <a
                href={SOCIAL_LINKS.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#F7F5F0] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-[#B5945B] shrink-0"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram · {SOCIAL_LINKS.instagram.handle}</span>
              </a>
            </li>
            <li>
              <a
                href={SOCIAL_LINKS.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#F7F5F0] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-[#B5945B] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook · /SteeleandJones</span>
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5 text-[#F7F5F0]/65">
              <Globe2 className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
              <span>
                {
                  {
                    en: 'Buenos Aires, Argentina · Worldwide DHL / FedEx',
                    es: 'Buenos Aires, Argentina · Envíos globales DHL / FedEx',
                    it: 'Buenos Aires, Argentina · Spedizioni globali DHL / FedEx',
                  }[lang]
                }
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal, Currency, Language & Theme Strip */}
      <div className="border-t border-[#F7F5F0]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F5F0]/55">
          <p>{UI_COPY.footer.copyright[lang]}</p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 hover:text-[#F7F5F0] transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#B5945B]" aria-hidden="true" />
                  <span>
                    {{ en: 'Light Mode', es: 'Modo Claro', it: 'Modalità Chiara' }[lang]}
                  </span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#B5945B]" aria-hidden="true" />
                  <span>
                    {{ en: 'Dark Mode', es: 'Modo Oscuro', it: 'Modalità Scura' }[lang]}
                  </span>
                </>
              )}
            </button>
            <span aria-hidden="true">·</span>
            <div className="flex items-center gap-1.5">
              {(['USD', 'EUR', 'ARS'] as Currency[]).map((curr, idx) => (
                <React.Fragment key={curr}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  <button
                    type="button"
                    onClick={() => onToggleCurrency(curr)}
                    className={currency === curr ? 'text-[#F7F5F0] font-semibold' : 'hover:text-[#F7F5F0]'}
                  >
                    {curr}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <span aria-hidden="true">·</span>
            <div className="flex items-center gap-1.5">
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'es', label: 'Español' },
                  { code: 'it', label: 'Italiano' },
                ] as { code: Language; label: string }[]
              ).map((item, idx) => (
                <React.Fragment key={item.code}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  <button
                    type="button"
                    onClick={() => onToggleLang(item.code)}
                    className={
                      lang === item.code ? 'text-[#F7F5F0] font-semibold' : 'hover:text-[#F7F5F0]'
                    }
                  >
                    {item.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
