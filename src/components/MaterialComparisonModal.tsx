import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import {
  Currency,
  formatPrice,
  GarmentType,
  Language,
  MATERIALS,
  UI_COPY,
} from '../data/content';

interface MaterialComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  garment: GarmentType;
  activeMaterialId: string;
  onSelectMaterial: (id: string) => void;
  lang: Language;
  currency: Currency;
}

export const MaterialComparisonModal: React.FC<MaterialComparisonModalProps> = ({
  isOpen,
  onClose,
  garment,
  activeMaterialId,
  onSelectMaterial,
  lang,
  currency,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const materials = MATERIALS.filter((m) => m.garment === garment);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1B1A]/65 dark:bg-black/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="material-comparator-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-[#F7F5F0] dark:bg-[#1C1916] border border-[#1C1B1A]/15 dark:border-[#F2EFE9]/15 rounded-sm shadow-xl">
        {/* Header */}
        <div className="px-6 py-5 bg-[#FFFFFF] dark:bg-[#24201C] border-b border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 flex items-start justify-between gap-4 sticky top-0 z-10">
          <div className="space-y-1">
            <h3
              id="material-comparator-title"
              className="font-serif text-xl sm:text-2xl text-[#1C1B1A] dark:text-[#F2EFE9]"
            >
              {garment === 'jacket'
                ? UI_COPY.comparator.titleJacket[lang]
                : UI_COPY.comparator.titleFedora[lang]}
            </h3>
            <p className="text-xs sm:text-sm text-[#1C1B1A]/70 dark:text-[#F2EFE9]/72">
              {UI_COPY.comparator.subtitle[lang]}
            </p>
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

        <div className="p-5 sm:p-6">
          {/* Desktop / Tablet comparison table */}
          <div className="hidden md:block bg-[#FFFFFF] dark:bg-[#24201C] border border-[#1C1B1A]/10 dark:border-[#F2EFE9]/12 rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 bg-[#EFECE5]/65 dark:bg-[#191613] text-[11px] font-semibold text-[#4A3525] dark:text-[#D4C3A3]">
                  <th className="py-3.5 px-4">{UI_COPY.comparator.colMaterial[lang]}</th>
                  <th className="py-3.5 px-4">{UI_COPY.comparator.colWeight[lang]}</th>
                  <th className="py-3.5 px-4">{UI_COPY.comparator.colFeel[lang]}</th>
                  <th className="py-3.5 px-4">{UI_COPY.comparator.colWeather[lang]}</th>
                  <th className="py-3.5 px-4">{UI_COPY.comparator.colSeason[lang]}</th>
                  <th className="py-3.5 px-4 text-right" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1B1A]/8 dark:divide-[#F2EFE9]/8 text-xs">
                {materials.map((mat) => {
                  const isActive = mat.id === activeMaterialId;
                  return (
                    <tr
                      key={mat.id}
                      className={
                        isActive
                          ? 'bg-[#F7F5F0]/90 dark:bg-[#2B2520]'
                          : 'hover:bg-[#F7F5F0]/45 dark:hover:bg-[#221E1B]/70'
                      }
                    >
                      <td className="py-4 px-4 align-top">
                        <div className="flex items-start gap-3">
                          <span
                            className="w-7 h-7 rounded-sm shrink-0 border border-[#1C1B1A]/20 dark:border-[#F2EFE9]/25 mt-0.5"
                            style={{
                              background: `linear-gradient(135deg, ${mat.swatchHex} 0%, ${mat.swatchSecondaryHex} 100%)`,
                            }}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-semibold text-sm text-[#1C1B1A] dark:text-[#F2EFE9]">
                              {mat.name[lang]}
                            </p>
                            <p className="text-[11px] font-semibold tabular-nums text-[#9E5834] dark:text-[#D4825A] mt-0.5">
                              {mat.priceDeltaUsd === 0
                                ? UI_COPY.configurator.includedLabel[lang]
                                : `+ ${formatPrice(mat.priceDeltaUsd, currency)}`}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 align-top text-[#1C1B1A]/80 dark:text-[#F2EFE9]/82 tabular-nums">
                        {mat.thickness[lang]}
                      </td>
                      <td className="py-4 px-4 align-top text-[#1C1B1A]/80 dark:text-[#F2EFE9]/82">
                        {mat.suppleness[lang]}
                      </td>
                      <td className="py-4 px-4 align-top text-[#1C1B1A]/80 dark:text-[#F2EFE9]/82">
                        {mat.weatherResistance[lang]}
                      </td>
                      <td className="py-4 px-4 align-top text-[#1C1B1A]/80 dark:text-[#F2EFE9]/82">
                        {mat.seasonUse[lang]}
                      </td>
                      <td className="py-4 px-4 align-top text-right">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectMaterial(mat.id);
                            onClose();
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap transition-colors ${
                            isActive
                              ? 'bg-[#9E5834] text-white'
                              : 'bg-[#1C1B1A] dark:bg-[#F2EFE9] text-[#F7F5F0] dark:text-[#141210] hover:bg-[#4A3525] dark:hover:bg-[#E2DBD0]'
                          }`}
                        >
                          {isActive && <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />}
                          <span>
                            {isActive
                              ? UI_COPY.comparator.selectedBtn[lang]
                              : UI_COPY.comparator.selectBtn[lang]}
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked comparison cards */}
          <div className="md:hidden space-y-3.5">
            {materials.map((mat) => {
              const isActive = mat.id === activeMaterialId;
              return (
                <div
                  key={mat.id}
                  className={`p-4 rounded-sm border space-y-3 ${
                    isActive
                      ? 'bg-[#FFFFFF] dark:bg-[#26211D] border-[#9E5834] dark:border-[#C97A50]'
                      : 'bg-[#FFFFFF] dark:bg-[#221E1B] border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span
                        className="w-8 h-8 rounded-sm shrink-0 border border-[#1C1B1A]/20 dark:border-[#F2EFE9]/25"
                        style={{
                          background: `linear-gradient(135deg, ${mat.swatchHex} 0%, ${mat.swatchSecondaryHex} 100%)`,
                        }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-sm text-[#1C1B1A] dark:text-[#F2EFE9]">
                          {mat.name[lang]}
                        </p>
                        <p className="text-xs font-semibold tabular-nums text-[#9E5834] dark:text-[#D4825A]">
                          {mat.priceDeltaUsd === 0
                            ? UI_COPY.configurator.includedLabel[lang]
                            : `+ ${formatPrice(mat.priceDeltaUsd, currency)}`}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectMaterial(mat.id);
                        onClose();
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#9E5834] text-white'
                          : 'bg-[#1C1B1A] dark:bg-[#F2EFE9] text-[#F7F5F0] dark:text-[#141210]'
                      }`}
                    >
                      {isActive && <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />}
                      <span>
                        {isActive
                          ? UI_COPY.comparator.selectedBtn[lang]
                          : UI_COPY.comparator.selectBtn[lang]}
                      </span>
                    </button>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2.5 border-t border-[#1C1B1A]/8 dark:border-[#F2EFE9]/10 text-xs">
                    <div>
                      <dt className="text-[11px] text-[#4A3525]/75 dark:text-[#D4C3A3]/75">
                        {UI_COPY.comparator.colWeight[lang]}
                      </dt>
                      <dd className="text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums">
                        {mat.thickness[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#4A3525]/75 dark:text-[#D4C3A3]/75">
                        {UI_COPY.comparator.colFeel[lang]}
                      </dt>
                      <dd className="text-[#1C1B1A] dark:text-[#F2EFE9]">{mat.suppleness[lang]}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#4A3525]/75 dark:text-[#D4C3A3]/75">
                        {UI_COPY.comparator.colWeather[lang]}
                      </dt>
                      <dd className="text-[#1C1B1A] dark:text-[#F2EFE9]">
                        {mat.weatherResistance[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#4A3525]/75 dark:text-[#D4C3A3]/75">
                        {UI_COPY.comparator.colSeason[lang]}
                      </dt>
                      <dd className="text-[#1C1B1A] dark:text-[#F2EFE9]">{mat.seasonUse[lang]}</dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialComparisonModal;
