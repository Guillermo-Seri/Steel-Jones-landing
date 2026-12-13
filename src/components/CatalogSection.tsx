import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BASE_PRICES_USD,
  Currency,
  formatPrice,
  GarmentType,
  Language,
  UI_COPY,
} from '../data/content';
import { ResilientImage } from './ResilientImage';
import jacketImage from '../assets/images/product_expedition_jacket_1796938589690.jpg';
import fedoraImage from '../assets/images/product_heritage_fedora_1796938589832.jpg';

interface CatalogSectionProps {
  lang: Language;
  currency: Currency;
  onSelectProduct: (garment: GarmentType) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  lang,
  currency,
  onSelectProduct,
}) => {
  const products = [
    {
      id: 'camperas',
      garment: 'jacket' as GarmentType,
      image: jacketImage,
      category: UI_COPY.catalog.jacket.category[lang],
      title: UI_COPY.catalog.jacket.title[lang],
      description: UI_COPY.catalog.jacket.description[lang],
      specs: UI_COPY.catalog.jacket.specs[lang],
      cta: UI_COPY.catalog.jacket.cta[lang],
      basePrice: BASE_PRICES_USD.jacket,
    },
    {
      id: 'sombreros',
      garment: 'fedora' as GarmentType,
      image: fedoraImage,
      category: UI_COPY.catalog.fedora.category[lang],
      title: UI_COPY.catalog.fedora.title[lang],
      description: UI_COPY.catalog.fedora.description[lang],
      specs: UI_COPY.catalog.fedora.specs[lang],
      cta: UI_COPY.catalog.fedora.cta[lang],
      basePrice: BASE_PRICES_USD.fedora,
    },
  ];

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#1A1715] py-20 lg:py-28 border-t border-[#1C1B1A]/8 dark:border-[#F2EFE9]/8 transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14 lg:mb-16 space-y-3.5">
          <p className="text-xs font-medium tracking-wide text-[#9E5834] dark:text-[#D4825A]">
            {UI_COPY.catalog.eyebrow[lang]}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1B1A] dark:text-[#F2EFE9] leading-[1.15]">
            {UI_COPY.catalog.title[lang]}
          </h2>
          <p className="text-[15px] sm:text-base text-[#1C1B1A]/70 dark:text-[#F2EFE9]/72 leading-relaxed dark:tracking-[0.01em]">
            {UI_COPY.catalog.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {products.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="group flex flex-col bg-[#F7F5F0]/55 dark:bg-[#221E1B] border border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE5] dark:bg-[#2A2420]">
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-7 sm:p-9 flex flex-col flex-1 justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs font-medium text-[#4A3525]/80 dark:text-[#D4C3A3]/85">
                      {item.category}
                    </span>
                    <span className="text-sm font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums whitespace-nowrap shrink-0">
                      {UI_COPY.catalog.fromLabel[lang]} {formatPrice(item.basePrice, currency)}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.75rem] text-[#1C1B1A] dark:text-[#F2EFE9] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[15px] text-[#1C1B1A]/72 dark:text-[#F2EFE9]/74 leading-relaxed dark:tracking-[0.01em]">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 space-y-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#4A3525] dark:text-[#D4C3A3]">
                    {item.specs.map((spec, index) => (
                      <React.Fragment key={spec}>
                        <span>{spec}</span>
                        {index < item.specs.length - 1 && (
                          <span className="text-[#B5945B]" aria-hidden="true">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.garment)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1C1B1A] dark:bg-[#F2EFE9] text-[#F7F5F0] dark:text-[#141210] text-sm font-medium rounded-sm hover:bg-[#4A3525] dark:hover:bg-[#E2DBD0] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5834]"
                  >
                    <span>{item.cta}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#B5945B] dark:text-[#9E5834]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
