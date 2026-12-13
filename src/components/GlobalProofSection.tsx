import React, { useRef, useState } from 'react';
import { GLOBAL_REGIONS, Language, TESTIMONIALS, UI_COPY } from '../data/content';

interface GlobalProofSectionProps {
  lang: Language;
}

const ROUTE_ARCS: Record<string, string> = {
  usa: 'M312,306 Q224,220 212,128',
  europe: 'M312,306 Q394,188 492,104',
  japan: 'M312,306 Q576,266 808,138',
  australia: 'M312,306 Q568,392 822,316',
};

export const GlobalProofSection: React.FC<GlobalProofSectionProps> = ({ lang }) => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('usa');
  const mapScrollRef = useRef<HTMLDivElement>(null);
  const activeRegion =
    GLOBAL_REGIONS.find((r) => r.id === selectedRegionId) || GLOBAL_REGIONS[0];

  const handleSelectRegion = (regionId: string, scrollIntoView = false) => {
    setSelectedRegionId(regionId);
    if (!scrollIntoView || !mapScrollRef.current) return;
    const region = GLOBAL_REGIONS.find((r) => r.id === regionId);
    const container = mapScrollRef.current;
    if (!region || container.scrollWidth <= container.clientWidth) return;
    // Map SVG x (range ~36..924) proportionally into horizontal scroll container
    const ratio = Math.max(0, Math.min(1, (region.x - 36) / 888));
    const targetLeft = ratio * container.scrollWidth - container.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  const getPinLabel = (regionId: string) => {
    switch (regionId) {
      case 'usa':
        return 'USA / CAN';
      case 'europe':
        return { en: 'Europe', es: 'Europa', it: 'Europa' }[lang];
      case 'japan':
        return { en: 'Japan', es: 'Japón', it: 'Giappone' }[lang];
      case 'australia':
        return 'Australia';
      default:
        return 'Buenos Aires';
    }
  };

  return (
    <section
      id="clientes"
      className="bg-[#F7F5F0] dark:bg-[#141210] py-20 lg:py-28 border-t border-[#1C1B1A]/8 dark:border-[#F2EFE9]/8 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14 space-y-3.5">
          <p className="text-xs font-medium tracking-wide text-[#9E5834] dark:text-[#D4825A]">
            {UI_COPY.global.eyebrow[lang]}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1B1A] dark:text-[#F2EFE9] leading-[1.15]">
            {UI_COPY.global.title[lang]}
          </h2>
          <p className="text-[15px] sm:text-base text-[#1C1B1A]/72 dark:text-[#F2EFE9]/74 leading-relaxed dark:tracking-[0.01em]">
            {UI_COPY.global.subtitle[lang]}
          </p>
        </div>

        {/* Minimalist Interactive World Dispatch Map + Regional Details */}
        <div className="bg-[#FFFFFF] dark:bg-[#1E1B18] border border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 rounded-sm p-4 sm:p-8 lg:p-10 mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Custom Minimalist SVG World Map with Flight Arcs from Buenos Aires */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
                <p className="text-xs text-[#4A3525]/80 dark:text-[#D4C3A3]/80">
                  {UI_COPY.global.mapHint[lang]}
                </p>
                <span className="text-xs font-medium text-[#9E5834] dark:text-[#D4825A] whitespace-nowrap">
                  Buenos Aires → 42 {{ en: 'countries', es: 'países', it: 'paesi' }[lang]}
                </span>
              </div>

              <div className="relative bg-[#F7F5F0]/75 dark:bg-[#141210] border border-[#1C1B1A]/8 dark:border-[#F2EFE9]/10 rounded-sm p-1.5 sm:p-4">
                <div
                  ref={mapScrollRef}
                  className="overflow-x-auto sm:overflow-visible touch-pan-x"
                >
                  <svg
                    viewBox="36 10 888 415"
                    className="min-w-[660px] sm:min-w-0 w-full h-auto block"
                    role="img"
                    aria-label={
                      {
                        en: 'Minimalist international shipping map from Buenos Aires to the US, Europe, Japan, Australia, and Latin America',
                        es: 'Mapa minimalista de envíos internacionales desde Buenos Aires hacia EE.UU., Europa, Japón, Australia y Latinoamérica',
                        it: 'Mappa minimalista delle spedizioni internazionali da Buenos Aires verso USA, Europa, Giappone, Australia e America Latina',
                      }[lang]
                    }
                  >
                    {/* Subtle latitude / longitude architectural grid */}
                    <g
                      className="stroke-[#1C1B1A] dark:stroke-[#F2EFE9]"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    >
                      <line x1="36" y1="110" x2="924" y2="110" />
                      <line x1="36" y1="220" x2="924" y2="220" />
                      <line x1="36" y1="330" x2="924" y2="330" />
                      <line x1="240" y1="10" x2="240" y2="425" />
                      <line x1="480" y1="10" x2="480" y2="425" />
                      <line x1="720" y1="10" x2="720" y2="425" />
                    </g>

                    {/* Editorial cartographic continental silhouettes with distinct island archipelagos */}
                    <g
                      className="fill-[#E2DBD0] dark:fill-[#2B2520] stroke-[#4A3525] dark:stroke-[#B5945B]"
                      strokeOpacity="0.24"
                      strokeWidth="1"
                      strokeLinejoin="round"
                    >
                      {/* North America & Central America */}
                      <path d="M74,78 L128,54 L188,52 L248,60 L294,82 L286,104 L260,118 L244,142 L220,162 L202,164 L188,184 L170,180 L150,158 L136,134 L106,118 L78,104 Z" />
                      {/* Greenland */}
                      <path d="M294,28 L348,22 L364,46 L338,68 L302,64 Z" />
                      {/* South America */}
                      <path d="M234,202 L276,204 L318,228 L348,258 L338,294 L318,324 L302,366 L284,394 L272,374 L268,322 L252,272 L230,238 Z" />
                      {/* Continental Europe */}
                      <path d="M442,96 L466,74 L496,60 L534,58 L554,74 L550,104 L536,120 L510,126 L486,126 L464,132 L442,126 L436,112 Z" />
                      {/* Great Britain & Ireland */}
                      <path d="M430,86 L440,80 L444,98 L432,104 Z" />
                      {/* Africa */}
                      <path d="M438,148 L488,144 L534,154 L568,184 L578,214 L554,248 L538,298 L510,334 L490,326 L478,274 L462,226 L434,206 L426,176 Z" />
                      {/* Madagascar */}
                      <path d="M562,274 L574,268 L576,298 L564,304 Z" />
                      {/* Mainland Asia (stopping west of the Sea of Japan & Korea Strait) */}
                      <path d="M554,74 L636,56 L724,60 L772,78 L782,96 L760,114 L754,132 L740,136 L732,124 L722,146 L706,178 L686,204 L672,196 L658,168 L636,196 L618,174 L594,162 L572,172 L548,144 L544,110 Z" />
                      {/* Japan Archipelago (clearly separated across the Sea of Japan) */}
                      <path d="M806,104 L820,98 L824,114 L810,118 Z" />
                      <path d="M798,124 L816,120 L822,138 L806,154 L792,158 L786,148 L798,136 Z" />
                      <path d="M780,158 L792,156 L790,170 L778,168 Z" />
                      {/* Maritime Southeast Asia (Philippines & Indonesia) */}
                      <path d="M736,178 L748,176 L750,196 L738,198 Z" />
                      <path d="M684,218 L718,224 L742,232 L736,242 L698,236 Z" />
                      {/* Australia & New Zealand */}
                      <path d="M738,274 L796,264 L842,286 L848,324 L820,348 L774,344 L738,322 Z" />
                      <path d="M866,338 L878,332 L874,358 L860,362 Z" />
                    </g>

                    {/* Curved shipping routes originating from Buenos Aires (312, 306) */}
                    <g fill="none">
                      {Object.entries(ROUTE_ARCS).map(([regionId, pathData]) => {
                        const isSelectedRoute = activeRegion.id === regionId;
                        return (
                          <path
                            key={regionId}
                            d={pathData}
                            stroke={isSelectedRoute ? '#9E5834' : '#B5945B'}
                            strokeWidth={isSelectedRoute ? '2.25' : '1.6'}
                            strokeDasharray="5 4"
                            strokeOpacity={isSelectedRoute ? '0.95' : '0.78'}
                          />
                        );
                      })}
                    </g>

                    {/* Interactive region pins */}
                    {GLOBAL_REGIONS.map((region) => {
                      const isActive = region.id === activeRegion.id;
                      const labelY = region.id === 'australia' ? region.y - 16 : region.y - 16;
                      return (
                        <g
                          key={region.id}
                          onClick={() => handleSelectRegion(region.id)}
                          className="cursor-pointer"
                        >
                          {isActive && (
                            <circle
                              cx={region.x}
                              cy={region.y}
                              r="18"
                              fill="#9E5834"
                              fillOpacity="0.22"
                            />
                          )}
                          <circle
                            cx={region.x}
                            cy={region.y}
                            r={isActive ? '8' : '6'}
                            className={
                              isActive
                                ? 'fill-[#9E5834] dark:fill-[#D4825A] stroke-[#F7F5F0] dark:stroke-[#141210]'
                                : 'fill-[#4A3525] dark:fill-[#B5945B] stroke-[#F7F5F0] dark:stroke-[#141210]'
                            }
                            strokeWidth="2.2"
                          />
                          <text
                            x={region.x}
                            y={labelY}
                            textAnchor="middle"
                            style={{ paintOrder: 'stroke' }}
                            className="text-[15px] sm:text-[14px] lg:text-[13px] font-semibold fill-[#1C1B1A] dark:fill-[#F2EFE9] stroke-[#F7F5F0] dark:stroke-[#141210]"
                            strokeWidth="4.5"
                            strokeLinejoin="round"
                          >
                            {getPinLabel(region.id)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Mobile horizontal swipe cue */}
                <p className="sm:hidden text-center text-[11px] text-[#4A3525]/70 dark:text-[#D4C3A3]/70 pt-1.5 pb-1">
                  {
                    {
                      en: '← Swipe the map to explore destinations →',
                      es: '← Desliza el mapa para recorrer los destinos →',
                      it: '← Scorri la mappa per esplorare le destinazioni →',
                    }[lang]
                  }
                </p>
              </div>
            </div>

            {/* Interactive Region Selector & Detail Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap gap-2">
                {GLOBAL_REGIONS.map((region) => {
                  const isActive = region.id === activeRegion.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => handleSelectRegion(region.id, true)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#1C1B1A] dark:bg-[#F2EFE9] text-[#F7F5F0] dark:text-[#141210] border-[#1C1B1A] dark:border-[#F2EFE9]'
                          : 'bg-[#F7F5F0] dark:bg-[#26211D] text-[#4A3525] dark:text-[#D4C3A3] border-[#1C1B1A]/12 dark:border-[#F2EFE9]/12 hover:border-[#1C1B1A]/35 dark:hover:border-[#F2EFE9]/35'
                      }`}
                    >
                      {region.name[lang]}
                    </button>
                  );
                })}
              </div>

              <div className="p-6 bg-[#F7F5F0]/75 dark:bg-[#24201C] border border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 rounded-sm space-y-4">
                <div>
                  <h3 className="font-serif text-2xl text-[#1C1B1A] dark:text-[#F2EFE9]">
                    {activeRegion.name[lang]}
                  </h3>
                  <p className="text-xs text-[#4A3525]/80 dark:text-[#D4C3A3]/80 mt-1">
                    {activeRegion.cities[lang]}
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10">
                  <div>
                    <dt className="text-[11px] text-[#1C1B1A]/60 dark:text-[#F2EFE9]/60">
                      {UI_COPY.global.ordersLabel[lang]}
                    </dt>
                    <dd className="font-serif text-2xl text-[#9E5834] dark:text-[#D4825A] tabular-nums mt-0.5">
                      {activeRegion.orders}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#1C1B1A]/60 dark:text-[#F2EFE9]/60">
                      {UI_COPY.global.transitLabel[lang]}
                    </dt>
                    <dd className="text-sm font-semibold text-[#1C1B1A] dark:text-[#F2EFE9] mt-1.5">
                      {activeRegion.transitDays[lang]}
                    </dd>
                  </div>
                </dl>

                <div className="pt-3 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10">
                  <p className="text-[11px] text-[#1C1B1A]/60 dark:text-[#F2EFE9]/60">
                    {UI_COPY.global.popularLabel[lang]}
                  </p>
                  <p className="text-sm font-medium text-[#1C1B1A] dark:text-[#F2EFE9] mt-0.5">
                    {activeRegion.favoriteModel[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Global Quantitative Proof Counters */}
          <div className="mt-10 pt-8 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {UI_COPY.global.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <p className="font-serif text-3xl text-[#1C1B1A] dark:text-[#F2EFE9] tabular-nums">
                  {stat.value[lang]}
                </p>
                <p className="text-xs sm:text-[13px] text-[#1C1B1A]/68 dark:text-[#F2EFE9]/68">
                  {stat.label[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Attributable International Client Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="bg-[#FFFFFF] dark:bg-[#1E1B18] border border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 rounded-sm p-7 flex flex-col justify-between space-y-6"
            >
              <blockquote className="text-[15px] text-[#1C1B1A]/82 dark:text-[#F2EFE9]/82 leading-[1.7] font-normal dark:tracking-[0.01em]">
                “{review.quote[lang]}”
              </blockquote>

              <figcaption className="pt-5 border-t border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 space-y-1">
                <p className="font-serif text-base font-semibold text-[#1C1B1A] dark:text-[#F2EFE9]">
                  {review.name}
                </p>
                <p className="text-xs text-[#4A3525] dark:text-[#D4C3A3]">
                  {review.location[lang]}
                </p>
                <p className="text-[11px] text-[#9E5834] dark:text-[#D4825A] pt-0.5">
                  {review.garment[lang]}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
