import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, MOCKUP_STEPS, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';
import { ToilePatternBlueprint } from './ToilePatternBlueprint';
import swatchesImage from '../assets/images/configurator_leather_craft_1796938592308.jpg';
import toileImage from '../assets/images/process_toile_fitting_1796938592326.jpg';
import jacketImage from '../assets/images/product_expedition_jacket_1796938589690.jpg';

interface MockupProcessSectionProps {
  lang: Language;
  onStartJacketConfig: () => void;
}

export const MockupProcessSection: React.FC<MockupProcessSectionProps> = ({
  lang,
  onStartJacketConfig,
}) => {
  // Default to Step 02 (Envío de Campera de Prueba / Toile) so the flat pattern graphic is immediately featured
  const [activeStepIndex, setActiveStepIndex] = useState(1);

  const stageMeta = [
    {
      image: swatchesImage,
      alt: {
        en: 'Artisanal selection of full-grain hides and solid brass hardware',
        es: 'Selección artesanal de cueros plena flor y herrajes de latón',
        it: 'Selezione artigianale di pelli pieno fiore e minuteria in ottone',
      }[lang],
      caption: {
        en: 'Step 01 · Full-grain hide, lining, and solid antique brass hardware selection.',
        es: 'Paso 01 · Selección de cuero plena flor, forro y herrajes de latón macizo.',
        it: 'Fase 01 · Selezione della pelle pieno fiore, fodera e minuteria in ottone massiccio.',
      }[lang],
    },
    {
      isBlueprint: true,
      alt: {
        en: 'Flat mock-up jacket pattern with dashed measurement indicator lines',
        es: 'Molde plano de campera de prueba con medidas indicadas en líneas punteadas',
        it: 'Cartamodello piano della giacca prova con misure indicate da linee tratteggiate',
      }[lang],
      caption: {
        en: 'Step 02 · Individual flat pattern drafting and worldwide canvas toile dispatch.',
        es: 'Paso 02 · Trazado del molde plano individual y envío de la toile en lona.',
        it: 'Fase 02 · Disegno del cartamodello personale e spedizione della toile in tela.',
      }[lang],
    },
    {
      image: toileImage,
      alt: UI_COPY.process.photoCaption[lang],
      caption: `${UI_COPY.process.stepLabel[lang]} 03 · ${UI_COPY.process.photoCaption[lang]}`,
    },
    {
      image: jacketImage,
      alt: {
        en: 'Finished bespoke Expedition jacket tailored in distressed cowhide',
        es: 'Campera Expedition definitiva confeccionada en cuero vacuno envejecido',
        it: 'Giacca Expedition definitiva realizzata in pelle bovina invecchiata',
      }[lang],
      caption: {
        en: 'Step 04 · Final hide cutting, hand-tailoring, and insured door-to-door delivery.',
        es: 'Paso 04 · Corte definitivo en cuero seleccionado y despacho asegurado.',
        it: 'Fase 04 · Taglio finale della pelle scelta, confezione a mano e consegna assicurata.',
      }[lang],
    },
  ];

  const activeStage = stageMeta[activeStepIndex];

  return (
    <section
      id="proceso"
      className="bg-[#F7F5F0] dark:bg-[#141210] py-20 lg:py-28 border-t border-[#1C1B1A]/8 dark:border-[#F2EFE9]/8 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top split intro: value proposition + step-synced editorial visual / flat pattern schematic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-16 lg:mb-20">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#9E5834] dark:text-[#D4825A]">
              {UI_COPY.process.eyebrow[lang]}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] text-[#1C1B1A] dark:text-[#F2EFE9] leading-[1.14]">
              {UI_COPY.process.title[lang]}
            </h2>
            <p className="text-[15px] sm:text-base text-[#1C1B1A]/75 dark:text-[#F2EFE9]/76 leading-[1.7] dark:tracking-[0.01em] max-w-[54ch]">
              {UI_COPY.process.subtitle[lang]}
            </p>

            {/* Active step spotlight note */}
            <div className="pt-4 border-t border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[#4A3525] dark:text-[#D4C3A3]">
                <span className="font-semibold">
                  {UI_COPY.process.stepLabel[lang]} {MOCKUP_STEPS[activeStepIndex].number} —{' '}
                  {MOCKUP_STEPS[activeStepIndex].title[lang]}
                </span>
                <span className="tabular-nums text-[#9E5834] dark:text-[#D4825A] font-medium">
                  {MOCKUP_STEPS[activeStepIndex].timing[lang]}
                </span>
              </div>
              <p className="text-sm text-[#1C1B1A]/75 dark:text-[#F2EFE9]/74 leading-relaxed">
                {MOCKUP_STEPS[activeStepIndex].detail[lang]}
              </p>

              {/* Compact step switcher inside spotlight */}
              <div
                className="pt-2 flex items-center gap-2"
                role="tablist"
                aria-label={
                  {
                    en: 'Step preview switcher',
                    es: 'Vista previa de pasos',
                    it: 'Selettore anteprima fasi',
                  }[lang]
                }
              >
                {MOCKUP_STEPS.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    role="tab"
                    aria-selected={activeStepIndex === idx}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`px-3 py-1.5 text-xs font-mono tabular-nums rounded-sm border transition-colors ${
                      activeStepIndex === idx
                        ? 'bg-[#1C1B1A] dark:bg-[#F2EFE9] text-[#F7F5F0] dark:text-[#141210] border-[#1C1B1A] dark:border-[#F2EFE9]'
                        : 'bg-transparent text-[#4A3525] dark:text-[#D4C3A3] border-[#1C1B1A]/15 dark:border-[#F2EFE9]/15 hover:border-[#1C1B1A]/40 dark:hover:border-[#F2EFE9]/40'
                    }`}
                  >
                    {s.number}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative h-full flex flex-col justify-between overflow-hidden rounded-sm border border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 bg-[#FAF8F3] dark:bg-[#191613]">
              {activeStage.isBlueprint ? (
                <>
                  <ToilePatternBlueprint lang={lang} />
                  <div className="border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 bg-[#FFFFFF] dark:bg-[#201C19] px-5 py-3.5">
                    <figcaption className="text-xs text-[#4A3525] dark:text-[#D4C3A3]">
                      {activeStage.caption}
                    </figcaption>
                  </div>
                </>
              ) : (
                <>
                  <ResilientImage
                    src={activeStage.image!}
                    alt={activeStage.alt}
                    fallbackTitle="Steele & Jones — Toile Mock-Up Fitting"
                    className="w-full h-full min-h-[320px] sm:min-h-[390px] object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1B1A]/85 via-[#1C1B1A]/35 to-transparent px-6 pt-10 pb-4">
                    <figcaption className="text-xs text-[#F7F5F0]/95">
                      {activeStage.caption}
                    </figcaption>
                  </div>
                </>
              )}
            </figure>
          </div>
        </div>

        {/* 4-Step Visual Timeline */}
        <div className="relative">
          {/* Continuous desktop hairline brass axis */}
          <div
            className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-[#B5945B]/45 dark:bg-[#B5945B]/30"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
            {MOCKUP_STEPS.map((step, index) => {
              const isSelected = activeStepIndex === index;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  className={`text-left group flex flex-col justify-between p-6 rounded-sm border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834] ${
                    isSelected
                      ? 'bg-[#FFFFFF] dark:bg-[#24201C] border-[#9E5834]/60 dark:border-[#C97A50]/70'
                      : 'bg-[#FFFFFF]/60 dark:bg-[#1C1916] border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 hover:bg-[#FFFFFF] dark:hover:bg-[#221E1B] hover:border-[#1C1B1A]/25 dark:hover:border-[#F2EFE9]/25'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-serif text-2xl tabular-nums transition-colors ${
                          isSelected
                            ? 'text-[#9E5834] dark:text-[#D4825A]'
                            : 'text-[#4A3525]/70 dark:text-[#D4C3A3]/70 group-hover:text-[#1C1B1A] dark:group-hover:text-[#F2EFE9]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="text-xs font-medium text-[#4A3525]/70 dark:text-[#D4C3A3]/75 tabular-nums">
                        {step.timing[lang]}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl text-[#1C1B1A] dark:text-[#F2EFE9] leading-snug">
                      {step.title[lang]}
                    </h3>

                    <p className="text-sm text-[#1C1B1A]/72 dark:text-[#F2EFE9]/74 leading-relaxed dark:tracking-[0.01em]">
                      {step.summary[lang]}
                    </p>
                  </div>

                  <p className="mt-5 pt-4 border-t border-[#1C1B1A]/8 dark:border-[#F2EFE9]/10 text-xs text-[#4A3525]/85 dark:text-[#D4C3A3]/85 leading-relaxed">
                    {step.detail[lang]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom action bridge into the interactive configurator */}
        <div className="mt-12 pt-8 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#1C1B1A]/75 dark:text-[#F2EFE9]/75">
            {UI_COPY.process.ctaNote[lang]}
          </p>
          <button
            type="button"
            onClick={onStartJacketConfig}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#9E5834] text-white text-sm font-semibold rounded-sm hover:bg-[#7E4325] dark:hover:bg-[#B0663E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B1A] dark:focus-visible:outline-[#F2EFE9]"
          >
            <span>{UI_COPY.process.ctaButton[lang]}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
