import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language, SOCIAL_LINKS, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';
import { BrandWordmark } from './BrandLogo';
import foundersStudioImg from '../assets/images/founders_studio_portrait_1797103214008.jpg';

interface AboutSectionProps {
  lang: Language;
  onNavigateConfigurator: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  lang,
  onNavigateConfigurator,
}) => {
  return (
    <section
      id="nosotros"
      className="bg-[#EFECE5]/65 dark:bg-[#181512] py-20 lg:py-28 border-t border-[#1C1B1A]/8 dark:border-[#F2EFE9]/8 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Studio Portrait Column */}
          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-sm border border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 bg-[#EAE4D8] dark:bg-[#221E1B]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={foundersStudioImg}
                  alt={UI_COPY.about.photoCaption[lang]}
                  fallbackTitle="Roberto & Diego — Steele & Jones"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1B1A]/85 via-[#1C1B1A]/40 to-transparent px-5 sm:px-6 pt-12 pb-4">
                <figcaption className="text-xs sm:text-[13px] text-[#F7F5F0]/95 tracking-[0.01em]">
                  {UI_COPY.about.photoCaption[lang]}
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Founders Story Column */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#9E5834] dark:text-[#D4825A]">
              {UI_COPY.about.eyebrow[lang]}
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1B1A] dark:text-[#F2EFE9] leading-[1.14]">
              {UI_COPY.about.title[lang]}
            </h2>

            <p className="text-xs font-medium text-[#4A3525]/85 dark:text-[#D4C3A3]/85">
              {UI_COPY.about.provenance[lang]}
            </p>

            <div className="space-y-4 text-[15px] sm:text-base text-[#1C1B1A]/78 dark:text-[#F2EFE9]/80 leading-[1.75] dark:tracking-[0.01em] max-w-[58ch]">
              {UI_COPY.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph[lang]}</p>
              ))}
            </div>

            {/* Adventure callout + fan signature */}
            <div className="pt-5 border-t border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 space-y-2.5">
              <p className="text-base sm:text-[17px] font-medium text-[#1C1B1A] dark:text-[#F2EFE9] leading-relaxed">
                {UI_COPY.about.adventureLead[lang]}{' '}
                <BrandWordmark className="text-[15px] sm:text-[17px] inline-block align-baseline" />
                {UI_COPY.about.adventureTrail[lang].startsWith('!') ? '' : ' '}
                {UI_COPY.about.adventureTrail[lang]}
              </p>
              <p className="font-serif italic text-lg text-[#4A3525] dark:text-[#D4C3A3]">
                {UI_COPY.about.signature[lang]}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={onNavigateConfigurator}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1B1A] dark:bg-[#F2EFE9] text-[#F7F5F0] dark:text-[#141210] text-sm font-medium rounded-sm hover:bg-[#4A3525] dark:hover:bg-[#E2DBD0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834]"
              >
                <span>{UI_COPY.about.cta[lang]}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-5">
                <a
                  href={SOCIAL_LINKS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram — @steele.and.jones"
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#4A3525] dark:text-[#D4C3A3] hover:text-[#9E5834] dark:hover:text-[#F2EFE9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-[#9E5834] dark:text-[#D4825A]"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>

                <span className="text-[#1C1B1A]/20 dark:text-[#F2EFE9]/20" aria-hidden="true">
                  ·
                </span>

                <a
                  href={SOCIAL_LINKS.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook — Steele & Jones"
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#4A3525] dark:text-[#D4C3A3] hover:text-[#9E5834] dark:hover:text-[#F2EFE9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-[#9E5834] dark:text-[#D4825A]"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
