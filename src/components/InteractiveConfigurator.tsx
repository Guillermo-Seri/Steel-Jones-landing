import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Plus,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import {
  BASE_PRICES_USD,
  Currency,
  EXTRAS,
  formatPrice,
  GarmentType,
  Language,
  MATERIALS,
  SILHOUETTES,
  UI_COPY,
} from '../data/content';
import {
  BespokeConfigState,
  CommissionItem,
  calculateConfigPriceUsd,
} from '../utils/configurator';
import { ResilientImage } from './ResilientImage';
import { BrandLogo } from './BrandLogo';

const MaterialComparisonModal = lazy(() => import('./MaterialComparisonModal'));

export type { BespokeConfigState };

interface InteractiveConfiguratorProps {
  lang: Language;
  currency: Currency;
  config: BespokeConfigState;
  orderBag: CommissionItem[];
  isQuoteOpen: boolean;
  shareCopied: boolean;
  onChangeGarment: (garment: GarmentType) => void;
  onSelectSilhouette: (id: string) => void;
  onSelectMaterial: (id: string) => void;
  onToggleExtra: (id: string) => void;
  onChangeMonogram: (text: string) => void;
  onAddToBundle: () => void;
  onRemoveFromBundle: (bundleId: string) => void;
  onCopyShareLink: () => void;
  onReset: () => void;
  onRequestQuote: () => void;
}

export const InteractiveConfigurator: React.FC<InteractiveConfiguratorProps> = ({
  lang,
  currency,
  config,
  orderBag,
  isQuoteOpen,
  shareCopied,
  onChangeGarment,
  onSelectSilhouette,
  onSelectMaterial,
  onToggleExtra,
  onChangeMonogram,
  onAddToBundle,
  onRemoveFromBundle,
  onCopyShareLink,
  onReset,
  onRequestQuote,
}) => {
  const [previewFocus, setPreviewFocus] = useState<'silhouette' | 'material'>('silhouette');
  const [isComparatorOpen, setIsComparatorOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [isConfiguratorInView, setIsConfiguratorInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setPreviewFocus('silhouette');
  }, [config.garment]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsConfiguratorInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const garmentSilhouettes = SILHOUETTES.filter((s) => s.garment === config.garment);
  const garmentMaterials = MATERIALS.filter((m) => m.garment === config.garment);
  const garmentExtras = EXTRAS.filter((e) => e.garment === config.garment);

  const activeSilhouette =
    garmentSilhouettes.find((s) => s.id === config.silhouetteId) || garmentSilhouettes[0];
  const activeMaterial =
    garmentMaterials.find((m) => m.id === config.materialId) || garmentMaterials[0];
  const activeExtras = garmentExtras.filter((e) => config.selectedExtraIds.includes(e.id));

  const baseUsd = BASE_PRICES_USD[config.garment];
  const materialDeltaUsd = activeMaterial.priceDeltaUsd;
  const activeTotalUsd = calculateConfigPriceUsd(config);

  const bundleTotalUsd = orderBag.reduce(
    (sum, item) => sum + calculateConfigPriceUsd(item),
    0
  );
  const effectiveTotalUsd = orderBag.length > 0 ? bundleTotalUsd : activeTotalUsd;
  const effectiveDepositUsd = Math.round(effectiveTotalUsd * 0.4);

  const previewPhoto =
    previewFocus === 'material' ? activeMaterial.image : activeSilhouette.image;
  const previewAlt =
    previewFocus === 'material' ? activeMaterial.name[lang] : activeSilhouette.name[lang];
  const hasMonogramEnabled = activeExtras.some((e) => e.isMonogram);

  const handleAddBundleClick = () => {
    onAddToBundle();
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const hasJacketInBag = orderBag.some((item) => item.garment === 'jacket');
  const hasFedoraInBag = orderBag.some((item) => item.garment === 'fedora');

  return (
    <section
      ref={sectionRef}
      id="configurador"
      className="bg-[#FFFFFF] dark:bg-[#1A1715] py-20 lg:py-28 border-t border-[#1C1B1A]/8 dark:border-[#F2EFE9]/8 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3.5">
            <p className="text-xs font-medium tracking-wide text-[#9E5834] dark:text-[#D4825A]">
              {UI_COPY.configurator.eyebrow[lang]}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1B1A] dark:text-[#F2EFE9] leading-[1.15]">
              {UI_COPY.configurator.title[lang]}
            </h2>
            <p className="text-[15px] sm:text-base text-[#1C1B1A]/72 dark:text-[#F2EFE9]/74 leading-relaxed dark:tracking-[0.01em]">
              {UI_COPY.configurator.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={onCopyShareLink}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#4A3525] dark:text-[#D4C3A3] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm hover:border-[#1C1B1A]/40 dark:hover:border-[#F2EFE9]/45 hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9] transition-colors whitespace-nowrap shrink-0"
            >
              {shareCopied ? (
                <Check className="w-3.5 h-3.5 text-[#9E5834] dark:text-[#D4825A]" aria-hidden="true" />
              ) : (
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {shareCopied
                  ? UI_COPY.configurator.shareLinkCopied[lang]
                  : UI_COPY.configurator.shareLinkCta[lang]}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onReset();
                setPreviewFocus('silhouette');
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#4A3525] dark:text-[#D4C3A3] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm hover:border-[#1C1B1A]/40 dark:hover:border-[#F2EFE9]/45 hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{UI_COPY.configurator.resetCta[lang]}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: interactive options */}
          <div className="lg:col-span-7 space-y-10">
            {/* Step 1: Garment selector */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-[#1C1B1A] dark:text-[#F2EFE9]">
                {UI_COPY.configurator.stepGarment[lang]}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {(['jacket', 'fedora'] as GarmentType[]).map((type) => {
                  const isActive = config.garment === type;
                  const label =
                    type === 'jacket'
                      ? UI_COPY.configurator.jacketTab[lang]
                      : UI_COPY.configurator.fedoraTab[lang];
                  const base = BASE_PRICES_USD[type];
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        onChangeGarment(type);
                        setPreviewFocus('silhouette');
                      }}
                      className={`p-5 text-left rounded-sm border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834] ${
                        isActive
                          ? 'bg-[#1C1B1A] dark:bg-[#F2EFE9] text-[#F7F5F0] dark:text-[#141210] border-[#1C1B1A] dark:border-[#F2EFE9]'
                          : 'bg-[#F7F5F0]/60 dark:bg-[#221E1B] text-[#1C1B1A] dark:text-[#F2EFE9] border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 hover:border-[#1C1B1A]/35 dark:hover:border-[#F2EFE9]/35'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-serif text-lg font-medium">{label}</span>
                        <span
                          className={`text-xs font-semibold tabular-nums whitespace-nowrap ${
                            isActive
                              ? 'text-[#B5945B] dark:text-[#9E5834]'
                              : 'text-[#4A3525] dark:text-[#D4C3A3]'
                          }`}
                        >
                          {formatPrice(base, currency)}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs ${
                          isActive
                            ? 'text-[#F7F5F0]/75 dark:text-[#141210]/75'
                            : 'text-[#1C1B1A]/65 dark:text-[#F2EFE9]/68'
                        }`}
                      >
                        {type === 'jacket'
                          ? {
                              en: 'Includes Worldwide Canvas Mock-Up',
                              es: 'Confección con Campera de Prueba (Toile)',
                              it: 'Include Giacca Prova in Tela (Toile)',
                            }[lang]
                          : {
                              en: 'Hand-blocked to millimeter fit',
                              es: 'Hormado a mano al milímetro exacto',
                              it: 'Modellato a mano al millimetro esatto',
                            }[lang]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Silhouette / Cut */}
            <div className="space-y-4 pt-8 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10">
              <h3 className="font-serif text-xl text-[#1C1B1A] dark:text-[#F2EFE9]">
                {UI_COPY.configurator.stepSilhouette[lang]}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {garmentSilhouettes.map((sil) => {
                  const isActive = sil.id === activeSilhouette.id;
                  return (
                    <button
                      key={sil.id}
                      type="button"
                      onClick={() => {
                        onSelectSilhouette(sil.id);
                        setPreviewFocus('silhouette');
                      }}
                      className={`group p-3.5 text-left rounded-sm border transition-colors duration-150 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834] ${
                        isActive
                          ? 'bg-[#F7F5F0] dark:bg-[#26211D] border-[#9E5834] dark:border-[#C97A50] ring-1 ring-[#9E5834]/30 dark:ring-[#C97A50]/40'
                          : 'bg-[#FFFFFF] dark:bg-[#201C19] border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 hover:border-[#1C1B1A]/30 dark:hover:border-[#F2EFE9]/30'
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden mb-3 bg-[#EAE4D9] dark:bg-[#2A2420] border border-[#1C1B1A]/8 dark:border-[#F2EFE9]/10">
                        <ResilientImage
                          src={sil.image}
                          alt={sil.name[lang]}
                          fallbackTitle={sil.name[lang]}
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        {isActive && (
                          <span
                            className="absolute top-2 right-2 w-5 h-5 rounded-sm bg-[#9E5834] text-white flex items-center justify-center shadow-sm"
                            aria-hidden="true"
                          >
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-[#1C1B1A] dark:text-[#F2EFE9]">
                        {sil.name[lang]}
                      </p>
                      <p className="mt-1.5 text-xs text-[#1C1B1A]/68 dark:text-[#F2EFE9]/70 leading-relaxed">
                        {sil.detail[lang]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Material / Leather with live tactile color swatch + comparison drawer trigger */}
            <div className="space-y-4 pt-8 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-xl text-[#1C1B1A] dark:text-[#F2EFE9]">
                  {UI_COPY.configurator.stepMaterial[lang]}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsComparatorOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E5834] dark:text-[#D4825A] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834]"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{UI_COPY.configurator.compareMaterialsCta[lang]}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {garmentMaterials.map((mat) => {
                  const isActive = mat.id === activeMaterial.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => {
                        onSelectMaterial(mat.id);
                        setPreviewFocus('material');
                      }}
                      className={`group p-3.5 text-left rounded-sm border transition-colors duration-150 flex flex-col justify-between gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834] ${
                        isActive
                          ? 'bg-[#F7F5F0] dark:bg-[#26211D] border-[#9E5834] dark:border-[#C97A50] ring-1 ring-[#9E5834]/30 dark:ring-[#C97A50]/40'
                          : 'bg-[#FFFFFF] dark:bg-[#201C19] border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 hover:border-[#1C1B1A]/30 dark:hover:border-[#F2EFE9]/30'
                      }`}
                    >
                      <div className="space-y-3.5">
                        <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-[#EAE4D9] dark:bg-[#2A2420] border border-[#1C1B1A]/8 dark:border-[#F2EFE9]/10">
                          <ResilientImage
                            src={mat.image}
                            alt={mat.name[lang]}
                            fallbackTitle={mat.name[lang]}
                            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          {isActive && (
                            <span
                              className="absolute top-2.5 right-2.5 w-5 h-5 rounded-sm bg-[#9E5834] text-white flex items-center justify-center shadow-sm"
                              aria-hidden="true"
                            >
                              <Check className="w-3 h-3 stroke-[2.5]" />
                            </span>
                          )}
                        </div>

                        <div className="flex items-start gap-3">
                          <span
                            className="w-10 h-10 rounded-sm shrink-0 border border-[#1C1B1A]/20 dark:border-[#F2EFE9]/25 shadow-inner relative overflow-hidden"
                            style={{
                              background: `linear-gradient(135deg, ${mat.swatchHex} 0%, ${mat.swatchSecondaryHex} 100%)`,
                            }}
                            aria-hidden="true"
                          >
                            <span
                              className="absolute inset-0 opacity-25"
                              style={{
                                backgroundImage:
                                  'radial-gradient(rgba(255,255,255,0.28) 0.5px, transparent 0.5px)',
                                backgroundSize: '4px 4px',
                              }}
                            />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-sm font-semibold text-[#1C1B1A] dark:text-[#F2EFE9]">
                                {mat.name[lang]}
                              </span>
                              <span className="text-xs font-semibold tabular-nums text-[#4A3525] dark:text-[#D4C3A3] whitespace-nowrap shrink-0">
                                {mat.priceDeltaUsd === 0
                                  ? UI_COPY.configurator.includedLabel[lang]
                                  : `+ ${formatPrice(mat.priceDeltaUsd, currency)}`}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#4A3525]/75 dark:text-[#D4C3A3]/75 mt-0.5">
                              {mat.origin[lang]}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-[#1C1B1A]/70 dark:text-[#F2EFE9]/72 leading-relaxed">
                          {mat.description[lang]}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#1C1B1A]/8 dark:border-[#F2EFE9]/10 flex items-center justify-between gap-2 text-[11px] text-[#4A3525]/85 dark:text-[#D4C3A3]/80">
                        <span>{mat.thickness[lang]}</span>
                        <span className="text-[#9E5834] dark:text-[#D4825A]">{mat.patina[lang]}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Extras & Bespoke Details */}
            <div className="space-y-4 pt-8 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10">
              <h3 className="font-serif text-xl text-[#1C1B1A] dark:text-[#F2EFE9]">
                {UI_COPY.configurator.stepExtras[lang]}
              </h3>
              <div className="space-y-3">
                {garmentExtras.map((extra) => {
                  const checked = config.selectedExtraIds.includes(extra.id);
                  return (
                    <div
                      key={extra.id}
                      className={`rounded-sm border transition-colors ${
                        checked
                          ? 'bg-[#F7F5F0]/90 dark:bg-[#26211D] border-[#9E5834]/60 dark:border-[#C97A50]/70'
                          : 'bg-[#FFFFFF] dark:bg-[#201C19] border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 hover:border-[#1C1B1A]/30 dark:hover:border-[#F2EFE9]/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleExtra(extra.id)}
                        role="checkbox"
                        aria-checked={checked}
                        className="w-full p-4 text-left flex items-start gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834]"
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#9E5834] border-[#9E5834] text-white'
                              : 'border-[#1C1B1A]/30 dark:border-[#F2EFE9]/30 bg-white dark:bg-[#141210]'
                          }`}
                          aria-hidden="true"
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-sm font-semibold text-[#1C1B1A] dark:text-[#F2EFE9]">
                              {extra.name[lang]}
                            </span>
                            <span className="text-xs font-semibold tabular-nums text-[#4A3525] dark:text-[#D4C3A3] whitespace-nowrap shrink-0">
                              {extra.priceUsd === 0
                                ? UI_COPY.configurator.includedLabel[lang]
                                : `+ ${formatPrice(extra.priceUsd, currency)}`}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#1C1B1A]/68 dark:text-[#F2EFE9]/70 leading-relaxed">
                            {extra.description[lang]}
                          </p>
                        </div>
                      </button>

                      {/* Conditional monogram text input */}
                      {extra.isMonogram && checked && (
                        <div className="px-4 pb-4 pl-12">
                          <label
                            htmlFor="monogram-input"
                            className="block text-xs font-medium text-[#4A3525] dark:text-[#D4C3A3] mb-1.5"
                          >
                            {UI_COPY.configurator.monogramLabel[lang]}
                          </label>
                          <input
                            id="monogram-input"
                            type="text"
                            maxLength={5}
                            value={config.monogramText}
                            onChange={(e) => onChangeMonogram(e.target.value.toUpperCase())}
                            placeholder={UI_COPY.configurator.monogramPlaceholder[lang]}
                            className="w-40 px-3 py-2 text-sm font-serif tracking-[0.2em] uppercase bg-white dark:bg-[#141210] border border-[#1C1B1A]/20 dark:border-[#F2EFE9]/22 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] placeholder:text-[#1C1B1A]/40 dark:placeholder:text-[#F2EFE9]/35 focus:outline-none focus:border-[#9E5834]"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: Sticky live preview & bespoke specification sheet */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#F7F5F0] dark:bg-[#221E1B] border border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 rounded-sm overflow-hidden">
              {/* Visual preview header with live swatch overlay */}
              <div className="relative aspect-[4/3] bg-[#E8E2D7] dark:bg-[#2A2420] overflow-hidden">
                <ResilientImage
                  key={previewPhoto}
                  src={previewPhoto}
                  alt={previewAlt}
                  fallbackTitle={previewAlt}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1B1A]/88 via-[#1C1B1A]/48 to-transparent p-5 flex items-end justify-between gap-4">
                  <div className="text-[#F7F5F0] min-w-0">
                    <p className="text-[11px] text-[#F7F5F0]/75">
                      {previewFocus === 'material'
                        ? UI_COPY.configurator.selectedFinish[lang]
                        : {
                            en: 'Selected Cut & Silhouette',
                            es: 'Corte y silueta seleccionados',
                            it: 'Taglio e modello selezionati',
                          }[lang]}
                    </p>
                    <p className="font-serif text-lg leading-tight mt-0.5 truncate">
                      {previewFocus === 'material'
                        ? activeMaterial.name[lang]
                        : activeSilhouette.name[lang]}
                    </p>
                  </div>
                  <div
                    className="w-11 h-11 rounded-sm border border-[#F7F5F0]/50 shadow-sm shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${activeMaterial.swatchHex} 0%, ${activeMaterial.swatchSecondaryHex} 100%)`,
                    }}
                    title={activeMaterial.name[lang]}
                  />
                </div>
              </div>

              {/* Clean preview mode switcher bar */}
              <div
                className="grid grid-cols-2 border-b border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 bg-[#EFECE5] dark:bg-[#191613]"
                role="tablist"
                aria-label={
                  {
                    en: 'Preview focus',
                    es: 'Modo de vista previa',
                    it: 'Modalità anteprima',
                  }[lang]
                }
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewFocus === 'silhouette'}
                  onClick={() => setPreviewFocus('silhouette')}
                  className={`py-2.5 px-3 text-xs font-medium whitespace-nowrap transition-colors border-r border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 ${
                    previewFocus === 'silhouette'
                      ? 'bg-[#F7F5F0] dark:bg-[#221E1B] text-[#9E5834] dark:text-[#D4825A] font-semibold'
                      : 'text-[#1C1B1A]/68 dark:text-[#F2EFE9]/68 hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {{ en: 'Cut View', es: 'Vista de corte', it: 'Vista taglio' }[lang]}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewFocus === 'material'}
                  onClick={() => setPreviewFocus('material')}
                  className={`py-2.5 px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                    previewFocus === 'material'
                      ? 'bg-[#F7F5F0] dark:bg-[#221E1B] text-[#9E5834] dark:text-[#D4825A] font-semibold'
                      : 'text-[#1C1B1A]/68 dark:text-[#F2EFE9]/68 hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {{ en: 'Finish View', es: 'Vista de acabado', it: 'Vista finitura' }[lang]}
                </button>
              </div>

              {/* Specification sheet */}
              <div className="p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#9E5834] dark:text-[#D4825A]">
                      {UI_COPY.configurator.previewTitle[lang]}
                    </p>
                    <h4 className="font-serif text-xl text-[#1C1B1A] dark:text-[#F2EFE9] mt-0.5">
                      {config.garment === 'jacket'
                        ? UI_COPY.configurator.jacketTab[lang]
                        : UI_COPY.configurator.fedoraTab[lang]}{' '}
                      — {activeSilhouette.name[lang]}
                    </h4>
                  </div>
                  <BrandLogo sizeClass="w-10 h-10 opacity-85" />
                </div>

                {/* Dual visual reference strip */}
                <div className="flex items-center gap-3.5 pb-4 border-b border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10">
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewFocus('silhouette')}
                      title={activeSilhouette.name[lang]}
                      className={`w-14 h-11 rounded-sm overflow-hidden border transition-colors bg-[#E8E2D7] dark:bg-[#2A2420] ${
                        previewFocus === 'silhouette'
                          ? 'border-[#9E5834] dark:border-[#C97A50] ring-1 ring-[#9E5834]/35'
                          : 'border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={activeSilhouette.image}
                        alt={activeSilhouette.name[lang]}
                        fallbackTitle={activeSilhouette.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewFocus('material')}
                      title={activeMaterial.name[lang]}
                      className={`w-14 h-11 rounded-sm overflow-hidden border transition-colors bg-[#E8E2D7] dark:bg-[#2A2420] ${
                        previewFocus === 'material'
                          ? 'border-[#9E5834] dark:border-[#C97A50] ring-1 ring-[#9E5834]/35'
                          : 'border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={activeMaterial.image}
                        alt={activeMaterial.name[lang]}
                        fallbackTitle={activeMaterial.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  </div>
                  <div className="min-w-0 text-xs space-y-0.5">
                    <p className="font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] truncate">
                      {activeMaterial.name[lang]}
                    </p>
                    <p className="text-[#4A3525]/80 dark:text-[#D4C3A3]/80 truncate">
                      {activeMaterial.thickness[lang]}
                    </p>
                    {hasMonogramEnabled && (
                      <p className="text-[#9E5834] dark:text-[#D4825A] font-medium">
                        {
                          {
                            en: 'Debossed monogram:',
                            es: 'Grabado interior:',
                            it: 'Monogramma interno:',
                          }[lang]
                        }{' '}
                        <span className="font-serif tracking-[0.18em]">
                          {config.monogramText.trim() || 'S.J.'}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Itemized lines for active garment */}
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#1C1B1A]/75 dark:text-[#F2EFE9]/75">
                      {activeSilhouette.name[lang]}
                    </dt>
                    <dd className="font-medium text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums whitespace-nowrap">
                      {formatPrice(baseUsd, currency)}
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#1C1B1A]/75 dark:text-[#F2EFE9]/75">
                      {activeMaterial.name[lang]}
                    </dt>
                    <dd className="font-medium text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums whitespace-nowrap">
                      {materialDeltaUsd === 0
                        ? UI_COPY.configurator.includedLabel[lang]
                        : `+ ${formatPrice(materialDeltaUsd, currency)}`}
                    </dd>
                  </div>

                  {activeExtras.map((ex) => (
                    <div key={ex.id} className="flex items-baseline justify-between gap-3 text-xs">
                      <dt className="text-[#1C1B1A]/70 dark:text-[#F2EFE9]/70 pr-2">
                        {ex.name[lang]}
                      </dt>
                      <dd className="font-medium text-[#4A3525] dark:text-[#D4C3A3] tabular-nums whitespace-nowrap">
                        {ex.priceUsd === 0
                          ? UI_COPY.configurator.includedLabel[lang]
                          : `+ ${formatPrice(ex.priceUsd, currency)}`}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Add to Order Bundle action + complementary garment shortcut */}
                <div className="pt-3 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleAddBundleClick}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-sm border border-[#1C1B1A]/25 dark:border-[#F2EFE9]/25 text-[#1C1B1A] dark:text-[#F2EFE9] hover:border-[#9E5834] dark:hover:border-[#D4825A] hover:text-[#9E5834] dark:hover:text-[#D4825A] transition-colors whitespace-nowrap"
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#9E5834] dark:text-[#D4825A]" aria-hidden="true" />
                          <span>{UI_COPY.configurator.addedToBundleCta[lang]}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{UI_COPY.configurator.addToBundleCta[lang]}</span>
                        </>
                      )}
                    </button>

                    {config.garment === 'jacket' && !hasFedoraInBag ? (
                      <button
                        type="button"
                        onClick={() => onChangeGarment('fedora')}
                        className="text-xs font-medium text-[#9E5834] dark:text-[#D4825A] hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        {UI_COPY.configurator.alsoAddFedora[lang]}
                      </button>
                    ) : config.garment === 'fedora' && !hasJacketInBag ? (
                      <button
                        type="button"
                        onClick={() => onChangeGarment('jacket')}
                        className="text-xs font-medium text-[#9E5834] dark:text-[#D4825A] hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        {UI_COPY.configurator.alsoAddJacket[lang]}
                      </button>
                    ) : null}
                  </div>
                  {orderBag.length === 0 && (
                    <p className="text-[11px] text-[#4A3525]/75 dark:text-[#D4C3A3]/75">
                      {UI_COPY.configurator.bundleHint[lang]}
                    </p>
                  )}
                </div>

                {/* Combined Commission Bag (shown when 1+ items added) */}
                {orderBag.length > 0 && (
                  <div className="pt-4 border-t border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#4A3525] dark:text-[#D4C3A3]">
                      <span>
                        {UI_COPY.configurator.bundleTitle[lang]} ({orderBag.length})
                      </span>
                      <span className="text-[11px] font-normal text-[#9E5834] dark:text-[#D4825A]">
                        DHL / FedEx
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {orderBag.map((item) => {
                        const sil =
                          SILHOUETTES.find(
                            (s) => s.garment === item.garment && s.id === item.silhouetteId
                          ) || SILHOUETTES.find((s) => s.garment === item.garment)!;
                        const mat =
                          MATERIALS.find(
                            (m) => m.garment === item.garment && m.id === item.materialId
                          ) || MATERIALS.find((m) => m.garment === item.garment)!;
                        const itemUsd = calculateConfigPriceUsd(item);

                        return (
                          <li
                            key={item.bundleId}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-sm bg-[#FFFFFF] dark:bg-[#191613] border border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] truncate">
                                {sil.name[lang]}
                              </p>
                              <p className="text-[11px] text-[#4A3525]/75 dark:text-[#D4C3A3]/75 truncate">
                                {mat.name[lang]}
                              </p>
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0">
                              <span className="font-semibold tabular-nums text-[#1C1B1A] dark:text-[#F2EFE9]">
                                {formatPrice(itemUsd, currency)}
                              </span>
                              <button
                                type="button"
                                onClick={() => onRemoveFromBundle(item.bundleId)}
                                aria-label={`Remove ${sil.name[lang]}`}
                                className="p-1 text-[#1C1B1A]/50 dark:text-[#F2EFE9]/50 hover:text-[#9E5834] dark:hover:text-[#D4825A] transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {/* Total & Deposit */}
                <div className="pt-4 border-t border-[#1C1B1A]/15 dark:border-[#F2EFE9]/15 space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-[#1C1B1A] dark:text-[#F2EFE9]">
                      {UI_COPY.configurator.estimatedTotal[lang]}
                    </span>
                    <span className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums">
                      {formatPrice(effectiveTotalUsd, currency)}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 text-xs text-[#4A3525] dark:text-[#D4C3A3]">
                    <span>{UI_COPY.configurator.depositLine[lang]}</span>
                    <span className="font-semibold tabular-nums">
                      {formatPrice(effectiveDepositUsd, currency)}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 text-xs text-[#1C1B1A]/65 dark:text-[#F2EFE9]/65">
                    <span>{UI_COPY.configurator.leadTimeLabel[lang]}</span>
                    <span>
                      {config.garment === 'jacket' || hasJacketInBag
                        ? UI_COPY.configurator.leadTimeJacket[lang]
                        : UI_COPY.configurator.leadTimeFedora[lang]}
                    </span>
                  </div>
                </div>

                {/* Primary CTA */}
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#9E5834] text-white text-sm font-semibold rounded-sm hover:bg-[#7E4325] dark:hover:bg-[#B0663E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B1A] dark:focus-visible:outline-[#F2EFE9]"
                >
                  <span>
                    {orderBag.length > 0
                      ? `${UI_COPY.configurator.submitBundleCta[lang]} (${orderBag.length})`
                      : UI_COPY.configurator.submitCta[lang]}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Compact Mobile Sticky Summary Bar (only visible on mobile while inside Configurator, <= 54px height) */}
      {isConfiguratorInView && !isQuoteOpen && !isComparatorOpen && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#F7F5F0]/95 dark:bg-[#1A1715]/95 backdrop-blur-md border-t border-[#1C1B1A]/15 dark:border-[#F2EFE9]/15 px-4 py-2.5 shadow-lg">
          <div className="max-w-[640px] mx-auto flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] text-[#4A3525] dark:text-[#D4C3A3] truncate">
                {orderBag.length > 0
                  ? `${UI_COPY.configurator.bundleTitle[lang]} (${orderBag.length})`
                  : activeSilhouette.name[lang]}
              </p>
              <p className="font-serif text-lg font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums leading-tight">
                {formatPrice(effectiveTotalUsd, currency)}
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#9E5834] text-white text-xs font-semibold rounded-sm hover:bg-[#7E4325] transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {orderBag.length > 0
                  ? `${UI_COPY.configurator.stickyQuoteBtn[lang]} (${orderBag.length})`
                  : UI_COPY.configurator.stickyQuoteBtn[lang]}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Lazy-loaded Material Comparison Modal */}
      {isComparatorOpen && (
        <Suspense fallback={null}>
          <MaterialComparisonModal
            isOpen={isComparatorOpen}
            onClose={() => setIsComparatorOpen(false)}
            garment={config.garment}
            activeMaterialId={activeMaterial.id}
            onSelectMaterial={(id) => {
              onSelectMaterial(id);
              setPreviewFocus('material');
            }}
            lang={lang}
            currency={currency}
          />
        </Suspense>
      )}
    </section>
  );
};
