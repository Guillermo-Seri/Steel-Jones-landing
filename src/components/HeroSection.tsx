import React from 'react';
import { ArrowRight, Globe2 } from 'lucide-react';
import { Language, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';
import { BrandLogo } from './BrandLogo';
import heroImage from '../assets/images/hero_expedition_jacket_1796938588343.jpg';

interface HeroSectionProps {
  lang: Language;
  onStartJacketConfig: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onStartJacketConfig }) => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#F7F5F0] dark:bg-[#141210] pt-10 pb-16 lg:pt-16 lg:pb-24 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Balanced 2-column split hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial copy column */}
          <div className="relative lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            {/* Large background emblem watermark behind H1 title */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 sm:-top-12 left-1/2 lg:left-[44%] -translate-x-1/2 z-0 flex items-center justify-center"
            >
              <BrandLogo
                variant="watermark"
                sizeClass="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] lg:w-[540px] lg:h-[540px]"
              />
            </div>

            <div className="relative z-10 space-y-6 lg:space-y-7">
              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[#4A3525] dark:text-[#D4C3A3]">
                <Globe2 className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
                <span>{UI_COPY.hero.kicker[lang]}</span>
              </div>

              <h1 className="font-serif text-[2.35rem] sm:text-[3.1rem] lg:text-[3.55rem] leading-[1.09] tracking-[-0.015em] dark:tracking-[-0.005em] text-[#1C1B1A] dark:text-[#F2EFE9] font-medium">
                {UI_COPY.hero.headline[lang]}
              </h1>

              <p className="text-[15px] sm:text-base leading-[1.7] text-[#1C1B1A]/75 dark:text-[#F2EFE9]/78 dark:tracking-[0.01em] max-w-[54ch]">
                {UI_COPY.hero.subtitle[lang]}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onStartJacketConfig}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#9E5834] text-[#FFFFFF] text-sm font-semibold rounded-sm hover:bg-[#7E4325] dark:hover:bg-[#B0663E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B1A] dark:focus-visible:outline-[#F2EFE9]"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#proceso"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-[#1C1B1A]/25 dark:border-[#F2EFE9]/25 text-[#1C1B1A] dark:text-[#F2EFE9] text-sm font-medium rounded-sm hover:border-[#1C1B1A] dark:hover:border-[#F2EFE9]/60 hover:bg-[#1C1B1A]/[0.03] dark:hover:bg-[#F2EFE9]/[0.05] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834]"
                >
                  {UI_COPY.hero.secondaryCta[lang]}
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-10 pt-6 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs text-[#4A3525]/85 dark:text-[#D4C3A3]/80">
              <BrandLogo sizeClass="w-7 h-7" />
              <span>steele-jones.com.ar</span>
              <span aria-hidden="true">·</span>
              <span>
                {
                  {
                    en: 'Selected Full-Grain Hides',
                    es: 'Cuero plena flor seleccionado',
                    it: 'Pelle pieno fiore selezionata',
                  }[lang]
                }
              </span>
              <span aria-hidden="true">·</span>
              <span>DHL Express / FedEx</span>
            </div>
          </div>

          {/* Editorial visual anchor column */}
          <div className="relative z-10 lg:col-span-6 flex flex-col">
            <figure className="relative flex-1 overflow-hidden rounded-sm bg-[#E8E2D7] dark:bg-[#221E1B] border border-[#1C1B1A]/10 dark:border-[#F2EFE9]/12">
              <ResilientImage
                src={heroImage}
                alt={UI_COPY.hero.photoCaption[lang]}
                fallbackTitle="Steele & Jones — Expedition '81 & Fedora"
                className="w-full h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] object-cover object-center"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1B1A]/85 via-[#1C1B1A]/40 to-transparent px-6 pt-12 pb-5">
                <figcaption className="text-xs sm:text-[13px] text-[#F7F5F0]/95 tracking-[0.01em]">
                  {UI_COPY.hero.photoCaption[lang]}
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column craft standards strip below hero split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {UI_COPY.hero.metrics.map((metric, idx) => (
            <div key={idx} className="space-y-1">
              <p className="font-serif text-2xl sm:text-[1.75rem] text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums">
                {metric.value[lang]}
              </p>
              <p className="text-xs sm:text-[13px] text-[#1C1B1A]/68 dark:text-[#F2EFE9]/68 leading-snug">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
