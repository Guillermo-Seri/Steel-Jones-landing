import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Currency, GarmentType, Language } from './data/content';
import {
  BespokeConfigState,
  buildShareableConfigUrl,
  CommissionItem,
  getDefaultConfig,
  parseConfigFromQuery,
} from './utils/configurator';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { MockupProcessSection } from './components/MockupProcessSection';
import { InteractiveConfigurator } from './components/InteractiveConfigurator';
import { AboutSection } from './components/AboutSection';
import { GlobalProofSection } from './components/GlobalProofSection';
import { FooterSection } from './components/FooterSection';

const QuoteModal = lazy(() => import('./components/QuoteModal'));

export type Theme = 'light' | 'dark';

const BAG_STORAGE_KEY = 'steele_jones_order_bag_v1';
const CURRENCY_STORAGE_KEY = 'steele_jones_currency_v1';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem('steel_jones_theme');
    if (stored === 'dark' || stored === 'light') return stored;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialCurrency(): Currency {
  if (typeof window === 'undefined') return 'USD';
  try {
    const stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (stored === 'USD' || stored === 'EUR' || stored === 'ARS') return stored;
  } catch {
    // ignore storage errors
  }
  return 'USD';
}

function getInitialConfig(): BespokeConfigState {
  if (typeof window !== 'undefined') {
    const fromUrl = parseConfigFromQuery(window.location.search);
    if (fromUrl) return fromUrl;
  }
  return getDefaultConfig('jacket');
}

function getInitialOrderBag(): CommissionItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.slice(0, 8);
  } catch {
    // ignore storage errors
  }
  return [];
}

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currency, setCurrency] = useState<Currency>(getInitialCurrency);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [config, setConfig] = useState<BespokeConfigState>(getInitialConfig);
  const [orderBag, setOrderBag] = useState<CommissionItem[]>(getInitialOrderBag);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    const titles: Record<Language, string> = {
      en: 'Steele & Jones — Bespoke Leather Jackets & Hand-Blocked Fedoras',
      es: 'Steele & Jones — Camperas de Cuero y Sombreros Fedora a Medida',
      it: 'Steele & Jones — Giacche in Pelle e Cappelli Fedora su Misura',
    };
    document.title = titles[lang];
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('steel_jones_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // ignore storage errors
    }
  }, [currency]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(orderBag));
    } catch {
      // ignore storage errors
    }
  }, [orderBag]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToConfigurator = () => {
    const el = document.getElementById('configurador');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChangeGarment = (garment: GarmentType) => {
    setConfig((prev) => {
      if (prev.garment === garment) return prev;
      return getDefaultConfig(garment);
    });
  };

  const handleSelectProductFromCatalog = (garment: GarmentType) => {
    handleChangeGarment(garment);
    scrollToConfigurator();
  };

  const handleToggleExtra = (extraId: string) => {
    setConfig((prev) => {
      const exists = prev.selectedExtraIds.includes(extraId);
      return {
        ...prev,
        selectedExtraIds: exists
          ? prev.selectedExtraIds.filter((id) => id !== extraId)
          : [...prev.selectedExtraIds, extraId],
      };
    });
  };

  const handleAddToBundle = () => {
    const bundleId = `${config.garment}-${Date.now().toString(36)}`;
    const newItem: CommissionItem = {
      ...config,
      selectedExtraIds: [...config.selectedExtraIds],
      bundleId,
    };
    setOrderBag((prev) => [...prev.slice(-7), newItem]);
  };

  const handleRemoveFromBundle = (bundleId: string) => {
    setOrderBag((prev) => prev.filter((item) => item.bundleId !== bundleId));
  };

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareableConfigUrl(config);
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // fallback silently if clipboard unavailable
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2200);
  };

  const quoteItems: BespokeConfigState[] = orderBag.length > 0 ? orderBag : [config];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] dark:bg-[#141210] text-[#1C1B1A] dark:text-[#F2EFE9] transition-colors duration-200">
      <Navbar
        lang={lang}
        currency={currency}
        theme={theme}
        onToggleLang={setLang}
        onToggleCurrency={setCurrency}
        onToggleTheme={toggleTheme}
        onNavigateConfigurator={scrollToConfigurator}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onStartJacketConfig={() => handleSelectProductFromCatalog('jacket')}
        />

        <CatalogSection
          lang={lang}
          currency={currency}
          onSelectProduct={handleSelectProductFromCatalog}
        />

        <MockupProcessSection
          lang={lang}
          onStartJacketConfig={() => handleSelectProductFromCatalog('jacket')}
        />

        <InteractiveConfigurator
          lang={lang}
          currency={currency}
          config={config}
          orderBag={orderBag}
          isQuoteOpen={isQuoteOpen}
          shareCopied={shareCopied}
          onChangeGarment={handleChangeGarment}
          onSelectSilhouette={(silhouetteId) =>
            setConfig((prev) => ({ ...prev, silhouetteId }))
          }
          onSelectMaterial={(materialId) =>
            setConfig((prev) => ({ ...prev, materialId }))
          }
          onToggleExtra={handleToggleExtra}
          onChangeMonogram={(monogramText) =>
            setConfig((prev) => ({ ...prev, monogramText }))
          }
          onAddToBundle={handleAddToBundle}
          onRemoveFromBundle={handleRemoveFromBundle}
          onCopyShareLink={handleCopyShareLink}
          onReset={() => setConfig(getDefaultConfig(config.garment))}
          onRequestQuote={() => setIsQuoteOpen(true)}
        />

        <AboutSection
          lang={lang}
          onNavigateConfigurator={scrollToConfigurator}
        />

        <GlobalProofSection lang={lang} />
      </main>

      <FooterSection
        lang={lang}
        currency={currency}
        theme={theme}
        onToggleLang={setLang}
        onToggleCurrency={setCurrency}
        onToggleTheme={toggleTheme}
      />

      {isQuoteOpen && (
        <Suspense fallback={null}>
          <QuoteModal
            isOpen={isQuoteOpen}
            onClose={() => setIsQuoteOpen(false)}
            lang={lang}
            currency={currency}
            items={quoteItems}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
