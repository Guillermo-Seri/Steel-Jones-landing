import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, Copy, Mail, MessageCircle, Ruler, X } from 'lucide-react';
import {
  Currency,
  EXTRAS,
  formatPrice,
  Language,
  MATERIALS,
  SILHOUETTES,
  UI_COPY,
} from '../data/content';
import {
  BespokeConfigState,
  calculateConfigPriceUsd,
  GuidedMeasurements,
  MeasurementUnit,
} from '../utils/configurator';
import { ResilientImage } from './ResilientImage';
import { BrandLogo, BrandWordmark } from './BrandLogo';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currency: Currency;
  items: BespokeConfigState[];
}

const DEFAULT_MEASUREMENTS: GuidedMeasurements = {
  unit: 'cm',
  height: '',
  weight: '',
  chest: '',
  shoulders: '',
  sleeve: '',
  headCircumference: '',
  hatOvalProfile: 'regular',
};

const DRAFT_STORAGE_KEY = 'steele_jones_quote_draft_v1';

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  lang,
  currency,
  items,
}) => {
  const [clientName, setClientName] = useState('');
  const [clientLocation, setClientLocation] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [measurements, setMeasurements] = useState<GuidedMeasurements>(DEFAULT_MEASUREMENTS);
  const [showMeasurements, setShowMeasurements] = useState(true);
  const [copied, setCopied] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Restore saved draft from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.clientName === 'string') setClientName(parsed.clientName);
      if (typeof parsed.clientLocation === 'string') setClientLocation(parsed.clientLocation);
      if (typeof parsed.clientNotes === 'string') setClientNotes(parsed.clientNotes);
      if (parsed.measurements && typeof parsed.measurements === 'object') {
        setMeasurements((prev) => ({ ...prev, ...parsed.measurements }));
      }
    } catch {
      // ignore invalid stored draft
    }
  }, []);

  // Persist draft edits locally so customer does not lose inputs on refresh
  useEffect(() => {
    try {
      window.localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          clientName,
          clientLocation,
          clientNotes,
          measurements,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [clientName, clientLocation, clientNotes, measurements]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setSubmittedRef(null);
      setCopied(false);
    }
  }, [isOpen]);

  if (!isOpen || items.length === 0) return null;

  const hasJacket = items.some((i) => i.garment === 'jacket');
  const hasFedora = items.some((i) => i.garment === 'fedora');

  const resolvedItems = items.map((item) => {
    const silhouette =
      SILHOUETTES.find((s) => s.garment === item.garment && s.id === item.silhouetteId) ||
      SILHOUETTES.find((s) => s.garment === item.garment)!;
    const material =
      MATERIALS.find((m) => m.garment === item.garment && m.id === item.materialId) ||
      MATERIALS.find((m) => m.garment === item.garment)!;
    const extras = EXTRAS.filter(
      (e) => e.garment === item.garment && item.selectedExtraIds.includes(e.id)
    );
    const hasMonogram = extras.some((e) => e.isMonogram);
    const subtotalUsd = calculateConfigPriceUsd(item);
    return { item, silhouette, material, extras, hasMonogram, subtotalUsd };
  });

  const totalUsd = resolvedItems.reduce((sum, entry) => sum + entry.subtotalUsd, 0);
  const depositUsd = Math.round(totalUsd * 0.4);

  const lengthUnit = measurements.unit === 'cm' ? 'cm' : 'in';
  const weightUnit = measurements.unit === 'cm' ? 'kg' : 'lbs';

  const formatMeasurementsSummary = (): string => {
    const parts: string[] = [];
    if (hasJacket) {
      if (measurements.height.trim()) {
        parts.push(`${UI_COPY.modal.heightLabel[lang]}: ${measurements.height.trim()} ${measurements.unit === 'cm' ? 'cm' : ''}`.trim());
      }
      if (measurements.weight.trim()) {
        parts.push(`${UI_COPY.modal.weightLabel[lang]}: ${measurements.weight.trim()} ${weightUnit}`);
      }
      if (measurements.chest.trim()) {
        parts.push(`${UI_COPY.modal.chestLabel[lang]}: ${measurements.chest.trim()} ${lengthUnit}`);
      }
      if (measurements.shoulders.trim()) {
        parts.push(`${UI_COPY.modal.shouldersLabel[lang]}: ${measurements.shoulders.trim()} ${lengthUnit}`);
      }
      if (measurements.sleeve.trim()) {
        parts.push(`${UI_COPY.modal.sleeveLabel[lang]}: ${measurements.sleeve.trim()} ${lengthUnit}`);
      }
    }
    if (hasFedora) {
      if (measurements.headCircumference.trim()) {
        parts.push(
          `${UI_COPY.modal.headCircLabel[lang]}: ${measurements.headCircumference.trim()} ${lengthUnit}`
        );
      }
      if (measurements.headCircumference.trim() || measurements.hatOvalProfile !== 'regular') {
        parts.push(
          `${UI_COPY.modal.hatFitLabel[lang]}: ${UI_COPY.modal.hatFitOptions[measurements.hatOvalProfile][lang]}`
        );
      }
    }
    return parts.join(' | ');
  };

  const measurementsLine = formatMeasurementsSummary();

  const itemSummaryLines = resolvedItems.map((entry, idx) => {
    const gLabel =
      entry.item.garment === 'jacket'
        ? UI_COPY.configurator.jacketTab[lang]
        : UI_COPY.configurator.fedoraTab[lang];
    const extrasText = entry.extras
      .map((e) =>
        e.isMonogram
          ? `${e.name[lang]} (${entry.item.monogramText.trim() || 'S.J.'})`
          : e.name[lang]
      )
      .join('; ');
    const prefix = resolvedItems.length > 1 ? `#${idx + 1} ` : '';
    return `${prefix}${gLabel} — ${entry.silhouette.name[lang]} | ${entry.material.name[lang]} | ${extrasText || '-'} (${formatPrice(entry.subtotalUsd, currency)})`;
  });

  const summaryByLang: Record<Language, string[]> = {
    en: [
      'STEELE & JONES — Bespoke Commission Inquiry',
      submittedRef ? `Ref: ${submittedRef}` : '',
      ...itemSummaryLines,
      `Estimated Total: ${formatPrice(totalUsd, currency)} (40% Deposit: ${formatPrice(depositUsd, currency)})`,
      clientName ? `Client: ${clientName}` : '',
      clientLocation ? `Destination: ${clientLocation}` : '',
      measurementsLine ? `Measurements (${measurements.unit}): ${measurementsLine}` : '',
      clientNotes ? `Notes: ${clientNotes}` : '',
    ],
    es: [
      'STEELE & JONES — Solicitud de Presupuesto a Medida',
      submittedRef ? `Ref: ${submittedRef}` : '',
      ...itemSummaryLines,
      `Estimado total: ${formatPrice(totalUsd, currency)} (Seña 40%: ${formatPrice(depositUsd, currency)})`,
      clientName ? `Cliente: ${clientName}` : '',
      clientLocation ? `Destino: ${clientLocation}` : '',
      measurementsLine ? `Medidas (${measurements.unit}): ${measurementsLine}` : '',
      clientNotes ? `Notas: ${clientNotes}` : '',
    ],
    it: [
      'STEELE & JONES — Richiesta di Preventivo su Misura',
      submittedRef ? `Rif: ${submittedRef}` : '',
      ...itemSummaryLines,
      `Totale stimato: ${formatPrice(totalUsd, currency)} (Acconto 40%: ${formatPrice(depositUsd, currency)})`,
      clientName ? `Cliente: ${clientName}` : '',
      clientLocation ? `Destinazione: ${clientLocation}` : '',
      measurementsLine ? `Misure (${measurements.unit}): ${measurementsLine}` : '',
      clientNotes ? `Note: ${clientNotes}` : '',
    ],
  };

  const summaryPlainText = summaryByLang[lang].filter(Boolean).join('\n');

  const whatsappHref = `https://wa.me/5491155550192?text=${encodeURIComponent(summaryPlainText)}`;
  const emailSubject = {
    en: `Steele & Jones Bespoke Inquiry${submittedRef ? ` (${submittedRef})` : ''}`,
    es: `Pedido a medida Steele & Jones${submittedRef ? ` (${submittedRef})` : ''}`,
    it: `Richiesta su misura Steele & Jones${submittedRef ? ` (${submittedRef})` : ''}`,
  }[lang];
  const emailHref = `mailto:atelier@steele-jones.com.ar?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(summaryPlainText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryPlainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDirectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const refCode = `SJ-2026-${randomNum}`;
    setSubmittedRef(refCode);
    try {
      window.localStorage.setItem(
        'steele_jones_last_submitted_quote',
        JSON.stringify({
          refCode,
          savedAt: new Date().toISOString(),
          summaryPlainText,
        })
      );
    } catch {
      // ignore storage errors
    }
  };

  const updateMeasurement = (field: keyof GuidedMeasurements, value: string) => {
    setMeasurements((prev) => ({ ...prev, [field]: value }));
  };

  const setUnit = (unit: MeasurementUnit) => {
    setMeasurements((prev) => ({ ...prev, unit }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1B1A]/65 dark:bg-black/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#F7F5F0] dark:bg-[#1C1916] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/15 rounded-sm shadow-xl">
        {/* Header */}
        <div className="px-6 py-5 bg-[#FFFFFF] dark:bg-[#24201C] border-b border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 flex items-start justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3.5 min-w-0">
            <BrandLogo sizeClass="w-11 h-11" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <BrandWordmark className="text-[13px] sm:text-sm pt-0.5" />
                <span className="font-brand text-[10px] font-bold tracking-[0.16em] text-[#9E5834] dark:text-[#D4825A] uppercase pt-0.5">
                  ATELIER
                </span>
              </div>
              <h3 id="quote-modal-title" className="font-serif text-xl sm:text-2xl text-[#1C1B1A] dark:text-[#F2EFE9] mt-1 truncate">
                {submittedRef ? UI_COPY.modal.confirmedTitle[lang] : UI_COPY.modal.title[lang]}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.modal.closeBtn[lang]}
            className="p-2 text-[#1C1B1A]/70 dark:text-[#F2EFE9]/70 hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9] min-w-[40px] min-h-[40px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#9E5834]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Summary block supporting 1 or multiple bundled items */}
          <div className="bg-[#FFFFFF] dark:bg-[#24201C] border border-[#1C1B1A]/10 dark:border-[#F2EFE9]/12 rounded-sm p-5 space-y-4">
            <div className="space-y-3.5 divide-y divide-[#1C1B1A]/8 dark:divide-[#F2EFE9]/10">
              {resolvedItems.map((entry, idx) => {
                const gName =
                  entry.item.garment === 'jacket'
                    ? UI_COPY.configurator.jacketTab[lang]
                    : UI_COPY.configurator.fedoraTab[lang];
                return (
                  <div key={`${entry.item.garment}-${idx}`} className={idx > 0 ? 'pt-3.5' : ''}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-9 rounded-sm overflow-hidden border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/20 shrink-0 bg-[#EAE4D9] dark:bg-[#2A2420]">
                          <ResilientImage
                            src={entry.silhouette.image}
                            alt={entry.silhouette.name[lang]}
                            fallbackTitle={entry.silhouette.name[lang]}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span
                          className="w-7 h-9 rounded-sm shrink-0 border border-[#1C1B1A]/20 dark:border-[#F2EFE9]/25"
                          style={{
                            background: `linear-gradient(135deg, ${entry.material.swatchHex} 0%, ${entry.material.swatchSecondaryHex} 100%)`,
                          }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="font-serif text-base sm:text-lg text-[#1C1B1A] dark:text-[#F2EFE9] leading-tight truncate">
                            {gName} · {entry.silhouette.name[lang]}
                          </p>
                          <p className="text-xs text-[#4A3525] dark:text-[#D4C3A3] mt-0.5 truncate">
                            {entry.material.name[lang]}
                          </p>
                        </div>
                      </div>
                      <span className="font-serif text-base font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums shrink-0">
                        {formatPrice(entry.subtotalUsd, currency)}
                      </span>
                    </div>

                    {entry.extras.length > 0 && (
                      <div className="mt-2 text-[11px] text-[#1C1B1A]/72 dark:text-[#F2EFE9]/72 leading-relaxed">
                        {entry.extras.map((e, i) => (
                          <React.Fragment key={e.id}>
                            <span>
                              {e.name[lang]}
                              {e.isMonogram && entry.hasMonogram
                                ? ` (${entry.item.monogramText.trim() || 'S.J.'})`
                                : ''}
                            </span>
                            {i < entry.extras.length - 1 && (
                              <span className="mx-1.5 text-[#B5945B]" aria-hidden="true">·</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-3.5 border-t border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 flex items-baseline justify-between gap-4">
              <span className="text-xs font-medium text-[#4A3525] dark:text-[#D4C3A3]">
                {UI_COPY.configurator.estimatedTotal[lang]}
              </span>
              <div className="text-right">
                <p className="font-serif text-xl font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums">
                  {formatPrice(totalUsd, currency)}
                </p>
                <p className="text-[11px] text-[#4A3525] dark:text-[#D4C3A3] tabular-nums">
                  {{ en: '40% deposit:', es: 'Seña 40%:', it: 'Acconto 40%:' }[lang]}{' '}
                  {formatPrice(depositUsd, currency)}
                </p>
              </div>
            </div>
          </div>

          {submittedRef ? (
            <div className="space-y-5">
              <div className="bg-[#FFFFFF] dark:bg-[#24201C] border border-[#9E5834]/40 dark:border-[#C97A50]/50 rounded-sm p-5 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#4A3525] dark:text-[#D4C3A3]">
                  <span>{UI_COPY.modal.referenceLabel[lang]}</span>
                  <span className="font-mono font-semibold text-[#9E5834] dark:text-[#D4825A] tabular-nums">
                    {submittedRef}
                  </span>
                </div>
                <p className="text-sm text-[#1C1B1A]/80 dark:text-[#F2EFE9]/80 leading-relaxed">
                  {UI_COPY.modal.confirmedBody[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#9E5834] text-white text-xs font-semibold rounded-sm hover:bg-[#7E4325] dark:hover:bg-[#B0663E] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.modal.whatsappBtn[lang]}</span>
                </a>
                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#1C1B1A] dark:bg-[#F2EFE9] text-white dark:text-[#141210] text-xs font-semibold rounded-sm hover:bg-[#4A3525] dark:hover:bg-[#E2DBD0] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.modal.emailBtn[lang]}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#1C1B1A]/20 dark:border-[#F2EFE9]/22 text-xs font-medium text-[#1C1B1A] dark:text-[#F2EFE9] rounded-sm hover:border-[#1C1B1A] dark:hover:border-[#F2EFE9] transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#9E5834] dark:text-[#D4825A]" aria-hidden="true" />
                      <span>{UI_COPY.modal.copiedBtn[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{UI_COPY.modal.copyBtn[lang]}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-xs font-medium text-[#4A3525] dark:text-[#D4C3A3] hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9] transition-colors"
              >
                {UI_COPY.modal.closeBtn[lang]}
              </button>
            </div>
          ) : (
            <form onSubmit={handleDirectSubmit} className="space-y-4">
              <p className="text-sm text-[#1C1B1A]/75 dark:text-[#F2EFE9]/75 leading-relaxed">
                {UI_COPY.modal.subtitle[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-medium text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                    {UI_COPY.modal.nameLabel[lang]}
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    maxLength={80}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={UI_COPY.modal.namePlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#141210] border border-[#1C1B1A]/18 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] placeholder:text-[#1C1B1A]/40 dark:placeholder:text-[#F2EFE9]/35 focus:outline-none focus:border-[#9E5834]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-country" className="block text-xs font-medium text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                    {UI_COPY.modal.countryLabel[lang]}
                  </label>
                  <input
                    id="quote-country"
                    type="text"
                    required
                    maxLength={100}
                    value={clientLocation}
                    onChange={(e) => setClientLocation(e.target.value)}
                    placeholder={UI_COPY.modal.countryPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#141210] border border-[#1C1B1A]/18 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] placeholder:text-[#1C1B1A]/40 dark:placeholder:text-[#F2EFE9]/35 focus:outline-none focus:border-[#9E5834]"
                  />
                </div>
              </div>

              {/* Guided Baseline Measurements (cm / in) */}
              <div className="bg-[#FFFFFF] dark:bg-[#24201C] border border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 rounded-sm overflow-hidden">
                <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#1C1B1A]/8 dark:border-[#F2EFE9]/10">
                  <button
                    type="button"
                    onClick={() => setShowMeasurements((prev) => !prev)}
                    className="inline-flex items-center gap-2 text-left text-xs font-semibold text-[#1C1B1A] dark:text-[#F2EFE9]"
                  >
                    <Ruler className="w-3.5 h-3.5 text-[#9E5834] dark:text-[#D4825A]" aria-hidden="true" />
                    <span>{UI_COPY.modal.measurementsTitle[lang]}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#4A3525] dark:text-[#D4C3A3] transition-transform ${
                        showMeasurements ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {showMeasurements && (
                    <div
                      className="inline-flex items-center rounded-sm border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 bg-[#F7F5F0] dark:bg-[#191613] p-0.5 text-[11px] font-semibold"
                      role="group"
                      aria-label="Measurement unit"
                    >
                      {(['cm', 'in'] as MeasurementUnit[]).map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => setUnit(u)}
                          className={`px-2.5 py-1 rounded-sm transition-colors ${
                            measurements.unit === u
                              ? 'bg-[#1C1B1A] dark:bg-[#F2EFE9] text-[#F7F5F0] dark:text-[#141210]'
                              : 'text-[#4A3525] dark:text-[#D4C3A3] hover:text-[#1C1B1A] dark:hover:text-[#F2EFE9]'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {showMeasurements && (
                  <div className="p-4 space-y-3.5">
                    <p className="text-[11px] text-[#4A3525]/80 dark:text-[#D4C3A3]/80">
                      {UI_COPY.modal.measurementsHint[lang]}
                    </p>

                    {hasJacket && (
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                        <div>
                          <label htmlFor="m-height" className="block text-[11px] text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                            {UI_COPY.modal.heightLabel[lang]} ({measurements.unit === 'cm' ? 'cm' : 'ft/in'})
                          </label>
                          <input
                            id="m-height"
                            type="text"
                            maxLength={12}
                            value={measurements.height}
                            onChange={(e) => updateMeasurement('height', e.target.value)}
                            placeholder={measurements.unit === 'cm' ? '178' : '5\'10"'}
                            className="w-full px-2.5 py-2 text-xs tabular-nums bg-[#F7F5F0]/50 dark:bg-[#141210] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] focus:outline-none focus:border-[#9E5834]"
                          />
                        </div>
                        <div>
                          <label htmlFor="m-weight" className="block text-[11px] text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                            {UI_COPY.modal.weightLabel[lang]} ({weightUnit})
                          </label>
                          <input
                            id="m-weight"
                            type="text"
                            maxLength={12}
                            value={measurements.weight}
                            onChange={(e) => updateMeasurement('weight', e.target.value)}
                            placeholder={measurements.unit === 'cm' ? '78' : '172'}
                            className="w-full px-2.5 py-2 text-xs tabular-nums bg-[#F7F5F0]/50 dark:bg-[#141210] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] focus:outline-none focus:border-[#9E5834]"
                          />
                        </div>
                        <div>
                          <label htmlFor="m-chest" className="block text-[11px] text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                            {UI_COPY.modal.chestLabel[lang]} ({lengthUnit})
                          </label>
                          <input
                            id="m-chest"
                            type="text"
                            maxLength={12}
                            value={measurements.chest}
                            onChange={(e) => updateMeasurement('chest', e.target.value)}
                            placeholder={measurements.unit === 'cm' ? '104' : '41'}
                            className="w-full px-2.5 py-2 text-xs tabular-nums bg-[#F7F5F0]/50 dark:bg-[#141210] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] focus:outline-none focus:border-[#9E5834]"
                          />
                        </div>
                        <div>
                          <label htmlFor="m-shoulders" className="block text-[11px] text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                            {UI_COPY.modal.shouldersLabel[lang]} ({lengthUnit})
                          </label>
                          <input
                            id="m-shoulders"
                            type="text"
                            maxLength={12}
                            value={measurements.shoulders}
                            onChange={(e) => updateMeasurement('shoulders', e.target.value)}
                            placeholder={measurements.unit === 'cm' ? '47' : '18.5'}
                            className="w-full px-2.5 py-2 text-xs tabular-nums bg-[#F7F5F0]/50 dark:bg-[#141210] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] focus:outline-none focus:border-[#9E5834]"
                          />
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <label htmlFor="m-sleeve" className="block text-[11px] text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                            {UI_COPY.modal.sleeveLabel[lang]} ({lengthUnit})
                          </label>
                          <input
                            id="m-sleeve"
                            type="text"
                            maxLength={12}
                            value={measurements.sleeve}
                            onChange={(e) => updateMeasurement('sleeve', e.target.value)}
                            placeholder={measurements.unit === 'cm' ? '64' : '25.2'}
                            className="w-full px-2.5 py-2 text-xs tabular-nums bg-[#F7F5F0]/50 dark:bg-[#141210] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] focus:outline-none focus:border-[#9E5834]"
                          />
                        </div>
                      </div>
                    )}

                    {hasFedora && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="m-head" className="block text-[11px] text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                            {UI_COPY.modal.headCircLabel[lang]} ({lengthUnit})
                          </label>
                          <input
                            id="m-head"
                            type="text"
                            maxLength={12}
                            value={measurements.headCircumference}
                            onChange={(e) => updateMeasurement('headCircumference', e.target.value)}
                            placeholder={measurements.unit === 'cm' ? '58.5' : '23.0'}
                            className="w-full px-2.5 py-2 text-xs tabular-nums bg-[#F7F5F0]/50 dark:bg-[#141210] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] focus:outline-none focus:border-[#9E5834]"
                          />
                        </div>
                        <div>
                          <label htmlFor="m-hat-oval" className="block text-[11px] text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                            {UI_COPY.modal.hatFitLabel[lang]}
                          </label>
                          <select
                            id="m-hat-oval"
                            value={measurements.hatOvalProfile}
                            onChange={(e) =>
                              updateMeasurement(
                                'hatOvalProfile',
                                e.target.value as GuidedMeasurements['hatOvalProfile']
                              )
                            }
                            className="w-full px-2.5 py-2 text-xs bg-[#F7F5F0]/50 dark:bg-[#141210] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] focus:outline-none focus:border-[#9E5834]"
                          >
                            <option value="regular">{UI_COPY.modal.hatFitOptions.regular[lang]}</option>
                            <option value="long">{UI_COPY.modal.hatFitOptions.long[lang]}</option>
                            <option value="round">{UI_COPY.modal.hatFitOptions.round[lang]}</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="quote-notes" className="block text-xs font-medium text-[#4A3525] dark:text-[#D4C3A3] mb-1">
                  {UI_COPY.modal.notesLabel[lang]}
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  maxLength={500}
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  placeholder={UI_COPY.modal.notesPlaceholder[lang]}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#141210] border border-[#1C1B1A]/18 dark:border-[#F2EFE9]/18 rounded-sm text-[#1C1B1A] dark:text-[#F2EFE9] placeholder:text-[#1C1B1A]/40 dark:placeholder:text-[#F2EFE9]/35 focus:outline-none focus:border-[#9E5834]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#9E5834] text-white text-sm font-semibold rounded-sm hover:bg-[#7E4325] dark:hover:bg-[#B0663E] transition-colors"
              >
                {UI_COPY.modal.confirmBtn[lang]}
              </button>

              <div className="pt-3 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 bg-[#1C1B1A] dark:bg-[#F2EFE9] text-white dark:text-[#141210] text-xs font-medium rounded-sm hover:bg-[#4A3525] dark:hover:bg-[#E2DBD0] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{UI_COPY.modal.whatsappBtn[lang]}</span>
                </a>
                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 bg-[#FFFFFF] dark:bg-[#24201C] border border-[#1C1B1A]/20 dark:border-[#F2EFE9]/20 text-[#1C1B1A] dark:text-[#F2EFE9] text-xs font-medium rounded-sm hover:border-[#1C1B1A] dark:hover:border-[#F2EFE9] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{UI_COPY.modal.emailBtn[lang]}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 bg-[#FFFFFF] dark:bg-[#24201C] border border-[#1C1B1A]/20 dark:border-[#F2EFE9]/20 text-[#1C1B1A] dark:text-[#F2EFE9] text-xs font-medium rounded-sm hover:border-[#1C1B1A] dark:hover:border-[#F2EFE9] transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#9E5834] dark:text-[#D4825A]" aria-hidden="true" />
                      <span>{UI_COPY.modal.copiedBtn[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{UI_COPY.modal.copyBtn[lang]}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuoteModal;
