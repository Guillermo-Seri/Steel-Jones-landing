import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Currency, Language, UI_COPY } from '../data/content';
import type { Theme } from '../App';
import { BrandLogo, BrandWordmark } from './BrandLogo';

interface NavbarProps {
  lang: Language;
  currency: Currency;
  theme: Theme;
  onToggleLang: (lang: Language) => void;
  onToggleCurrency: (currency: Currency) => void;
  onToggleTheme: () => void;
  onNavigateConfigurator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currency,
  theme,
  onToggleLang,
  onToggleCurrency,
  onToggleTheme,
  onNavigateConfigurator,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#camperas', label: UI_COPY.nav.jackets[lang] },
    { href: '#sombreros', label: UI_COPY.nav.hats[lang] },
    { href: '#proceso', label: UI_COPY.nav.process[lang] },
    { href: '#nosotros', label: UI_COPY.nav.about[lang] },
    { href: '#clientes', label: UI_COPY.nav.clients[lang] },
  ];

  const handleCtaClick = () => {
    setMobileOpen(false);
    onNavigateConfigurator();
  };

  const nextLangMap: Record<Language, Language> = {
    en: 'es',
    es: 'it',
    it: 'en',
  };

  const themeLabels: Record<Language, { toLight: string; toDark: string; light: string; dark: string; navAria: string; currencyAria: string; langAria: string; openMenu: string; closeMenu: string; switchNextLang: string }> = {
    en: {
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
      light: 'Light',
      dark: 'Dark',
      navAria: 'Primary navigation',
      currencyAria: 'Currency',
      langAria: 'Language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchNextLang: 'Switch language to Spanish',
    },
    es: {
      toLight: 'Cambiar a modo claro',
      toDark: 'Cambiar a modo oscuro',
      light: 'Claro',
      dark: 'Oscuro',
      navAria: 'Navegación principal',
      currencyAria: 'Moneda',
      langAria: 'Idioma',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      switchNextLang: 'Cambiar idioma a italiano',
    },
    it: {
      toLight: 'Passa alla modalità chiara',
      toDark: 'Passa alla modalità scura',
      light: 'Chiaro',
      dark: 'Scuro',
      navAria: 'Navigazione principale',
      currencyAria: 'Valuta',
      langAria: 'Lingua',
      openMenu: 'Apri menu',
      closeMenu: 'Chiudi menu',
      switchNextLang: 'Passa alla lingua inglese',
    },
  };

  const t = themeLabels[lang];
  const themeAriaLabel = theme === 'dark' ? t.toLight : t.toDark;

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/95 dark:bg-[#141210]/95 backdrop-blur-md border-b border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 xl:px-8 h-16 lg:h-20 flex items-center justify-between gap-3 xl:gap-8">
        {/* Zone 1: Brand crest logo + geometric Futura-style wordmark */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2 sm:gap-2.5 xl:gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E5834]"
        >
          <BrandLogo sizeClass="w-8 h-8 sm:w-9 sm:h-9 xl:w-11 xl:h-11" />
          <BrandWordmark className="text-[15px] sm:text-[17px] lg:text-[16px] xl:text-[21px] pt-0.5" />
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label={t.navAria}
          className="hidden lg:flex items-center gap-2 xl:gap-5 text-xs xl:text-sm font-medium text-[#1C1B1A]/75 dark:text-[#F2EFE9]/75"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#9E5834] dark:after:bg-[#B5945B] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E5834]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Currency/Language selector + theme toggle + primary CTA */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3.5 shrink-0">
          <div className="flex items-center gap-1.5 xl:gap-2 text-[11px] xl:text-xs font-medium text-[#1C1B1A]/75 dark:text-[#F2EFE9]/75 select-none">
            <div className="flex items-center gap-0.5 xl:gap-1" role="group" aria-label={t.currencyAria}>
              {(['USD', 'EUR', 'ARS'] as Currency[]).map((curr, idx) => (
                <React.Fragment key={curr}>
                  {idx > 0 && (
                    <span className="text-[#1C1B1A]/25 dark:text-[#F2EFE9]/25" aria-hidden="true">/</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleCurrency(curr)}
                    className={`px-0.5 xl:px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 ${
                      currency === curr
                        ? 'text-[#1C1B1A] dark:text-[#F2EFE9] font-semibold underline decoration-[#B5945B] underline-offset-4'
                        : 'hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9]'
                    }`}
                  >
                    {curr}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <span className="text-[#1C1B1A]/20 dark:text-[#F2EFE9]/20" aria-hidden="true">|</span>

            <div className="flex items-center gap-0.5 xl:gap-1" role="group" aria-label={t.langAria}>
              {(['en', 'es', 'it'] as Language[]).map((code, idx) => (
                <React.Fragment key={code}>
                  {idx > 0 && (
                    <span className="text-[#1C1B1A]/25 dark:text-[#F2EFE9]/25" aria-hidden="true">/</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleLang(code)}
                    className={`px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 ${
                      lang === code
                        ? 'text-[#1C1B1A] dark:text-[#F2EFE9] font-semibold underline decoration-[#B5945B] underline-offset-4'
                        : 'hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeAriaLabel}
            aria-pressed={theme === 'dark'}
            title={themeAriaLabel}
            className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-sm bg-[#FFFFFF] dark:bg-[#24201C] border border-[#1C1B1A]/25 dark:border-[#F2EFE9]/25 text-xs font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] hover:border-[#9E5834] dark:hover:border-[#B5945B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#B5945B]" aria-hidden="true" />
                <span>{t.light}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#9E5834]" aria-hidden="true" />
                <span>{t.dark}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCtaClick}
            className="px-3 xl:px-4 py-2.5 bg-[#9E5834] text-[#FFFFFF] text-xs font-semibold tracking-wide rounded-sm hover:bg-[#7E4325] dark:hover:bg-[#B0663E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B1A] dark:focus-visible:outline-[#F2EFE9]"
          >
            {UI_COPY.nav.cta[lang]}
          </button>
        </div>

        {/* Tablet & Mobile bar (always shows clear dark mode button + language + menu) */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeAriaLabel}
            aria-pressed={theme === 'dark'}
            title={themeAriaLabel}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 min-h-[40px] rounded-sm bg-[#FFFFFF] dark:bg-[#24201C] border border-[#1C1B1A]/25 dark:border-[#F2EFE9]/25 text-xs font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] hover:border-[#9E5834] dark:hover:border-[#B5945B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E5834]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#B5945B]" aria-hidden="true" />
                <span className="hidden sm:inline">{t.light}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#9E5834]" aria-hidden="true" />
                <span className="hidden sm:inline">{t.dark}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onToggleLang(nextLangMap[lang])}
            className="text-xs font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] px-2 py-2 min-h-[40px] whitespace-nowrap shrink-0"
            aria-label={t.switchNextLang}
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-[#1C1B1A] dark:text-[#F2EFE9] min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#9E5834]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] dark:bg-[#1A1715] border-b border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 px-5 py-6 space-y-5">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#1C1B1A] dark:text-[#F2EFE9] py-1.5 border-b border-[#1C1B1A]/5 dark:border-[#F2EFE9]/8"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between pt-2 text-xs text-[#1C1B1A]/75 dark:text-[#F2EFE9]/75">
            <div className="flex items-center gap-1.5">
              {(['USD', 'EUR', 'ARS'] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => onToggleCurrency(curr)}
                  className={`px-2.5 py-1.5 rounded-sm border ${
                    currency === curr
                      ? 'border-[#1C1B1A] dark:border-[#F2EFE9] text-[#1C1B1A] dark:text-[#F2EFE9] font-semibold'
                      : 'border-[#1C1B1A]/15 dark:border-[#F2EFE9]/15'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {(['en', 'es', 'it'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  className={`px-2.5 py-1.5 rounded-sm border ${
                    lang === code
                      ? 'border-[#1C1B1A] dark:border-[#F2EFE9] text-[#1C1B1A] dark:text-[#F2EFE9] font-semibold'
                      : 'border-[#1C1B1A]/15 dark:border-[#F2EFE9]/15'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCtaClick}
            className="w-full py-3.5 px-5 bg-[#9E5834] text-white text-sm font-semibold rounded-sm hover:bg-[#7E4325] dark:hover:bg-[#B0663E] transition-colors"
          >
            {UI_COPY.nav.cta[lang]}
          </button>
        </div>
      )}
    </header>
  );
};
