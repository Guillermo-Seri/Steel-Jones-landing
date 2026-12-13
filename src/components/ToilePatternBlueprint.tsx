import React from 'react';
import { Language } from '../data/content';
import { BrandLogo } from './BrandLogo';

interface ToilePatternBlueprintProps {
  lang: Language;
}

export const ToilePatternBlueprint: React.FC<ToilePatternBlueprintProps> = ({ lang }) => {
  const labels = {
    en: {
      sheetTitle: 'FLAT PATTERN · MOCK-UP TOILE (02)',
      scale: '1:1 BESPOKE DRAFT',
      shoulder: 'Shoulders · 47.5 cm',
      chest: 'Chest · 56.0 cm',
      sleeve: 'Sleeve · 64.5 cm',
      backLength: 'Length · 66.0 cm',
      hem: 'Waist · 51.0 cm',
      grain: 'GRAIN',
      aria: 'Flat jacket pattern blueprint with dashed lines indicating shoulder, chest, sleeve, length, and waist measurements',
    },
    es: {
      sheetTitle: 'MOLDE PLANO · TOILE DE PRUEBA (02)',
      scale: 'ESCALA 1:1 A MEDIDA',
      shoulder: 'Hombros · 47,5 cm',
      chest: 'Pecho · 56,0 cm',
      sleeve: 'Manga · 64,5 cm',
      backLength: 'Largo · 66,0 cm',
      hem: 'Cintura · 51,0 cm',
      grain: 'HILO',
      aria: 'Molde plano de campera con líneas punteadas indicando medidas de hombros, pecho, manga, largo y cintura',
    },
    it: {
      sheetTitle: 'CARTAMODELLO PIANO · TOILE DI PROVA (02)',
      scale: 'SCALA 1:1 SU MISURA',
      shoulder: 'Spalle · 47,5 cm',
      chest: 'Torace · 56,0 cm',
      sleeve: 'Manica · 64,5 cm',
      backLength: 'Lunghezza · 66,0 cm',
      hem: 'Vita · 51,0 cm',
      grain: 'DRITTOFILO',
      aria: 'Cartamodello piano della giacca con linee tratteggiate per spalle, torace, manica, lunghezza e vita',
    },
  }[lang];

  return (
    <div className="w-full h-full min-h-[320px] sm:min-h-[390px] bg-[#FAF8F3] dark:bg-[#191613] flex flex-col justify-between p-4 sm:p-6 select-none">
      {/* Blueprint header strip with atelier stamp */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#1C1B1A]/10 dark:border-[#F2EFE9]/10 text-[11px] font-mono tracking-wider text-[#4A3525] dark:text-[#D4C3A3]">
        <div className="flex items-center gap-2 min-w-0">
          <BrandLogo sizeClass="w-6 h-6" />
          <span className="truncate">{labels.sheetTitle}</span>
        </div>
        <span className="text-[#9E5834] dark:text-[#D4825A] whitespace-nowrap shrink-0">{labels.scale}</span>
      </div>

      {/* Flat jacket pattern & dashed measurement lines SVG */}
      <div className="flex-1 flex items-center justify-center py-2">
        <svg
          viewBox="0 0 640 450"
          className="w-full h-auto max-h-[350px] block"
          role="img"
          aria-label={labels.aria}
        >
          <defs>
            {/* Subtle drafting grid pattern */}
            <pattern id="draftGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                className="stroke-[#1C1B1A] dark:stroke-[#F2EFE9]"
                strokeOpacity="0.06"
                strokeWidth="0.8"
              />
            </pattern>
            {/* Precision arrow markers for dashed dimension lines */}
            <marker
              id="dimTick"
              viewBox="0 0 8 8"
              refX="4"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <line
                x1="4"
                y1="0.5"
                x2="4"
                y2="7.5"
                className="stroke-[#9E5834] dark:stroke-[#D4825A]"
                strokeWidth="1.5"
              />
            </marker>
            <marker
              id="dimArrowEnd"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 2 L 8 5 L 1 8"
                fill="none"
                className="stroke-[#9E5834] dark:stroke-[#D4825A]"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* Drafting graph background */}
          <rect
            x="16"
            y="10"
            width="608"
            height="430"
            rx="2"
            fill="url(#draftGrid)"
            className="stroke-[#1C1B1A]/12 dark:stroke-[#F2EFE9]/12"
            strokeWidth="1"
          />

          {/* Flat Jacket Pattern Silhouette (Canvas Toile / Mold) */}
          <g strokeLinejoin="round" strokeLinecap="round">
            {/* Main flat body & sleeves fill */}
            <path
              d="M276,82 L202,102 L112,262 L148,282 L208,184 L208,382 L432,382 L432,184 L492,282 L528,262 L438,102 L364,82 Q320,96 276,82 Z"
              className="fill-[#EFECE5] dark:fill-[#24201C] stroke-[#1C1B1A] dark:stroke-[#F2EFE9]"
              strokeWidth="1.75"
            />

            {/* Shirt Collar pattern outline */}
            <path
              d="M276,82 L258,120 L314,104 L320,96 L326,104 L382,120 L364,82 Q320,98 276,82 Z"
              className="fill-[#F7F5F0] dark:fill-[#2C2722] stroke-[#1C1B1A] dark:stroke-[#F2EFE9]"
              strokeWidth="1.5"
            />
            {/* Back neck stand */}
            <path
              d="M276,82 Q320,70 364,82"
              fill="none"
              className="stroke-[#1C1B1A]/65 dark:stroke-[#F2EFE9]/65"
              strokeWidth="1.25"
            />

            {/* Armscye (shoulder-to-sleeve) tailoring seam curves */}
            <path
              d="M202,102 Q220,148 208,184"
              fill="none"
              className="stroke-[#1C1B1A]/75 dark:stroke-[#F2EFE9]/75"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <path
              d="M438,102 Q420,148 432,184"
              fill="none"
              className="stroke-[#1C1B1A]/75 dark:stroke-[#F2EFE9]/75"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />

            {/* Sleeve cuff seam lines */}
            <line
              x1="120"
              y1="248"
              x2="156"
              y2="268"
              className="stroke-[#1C1B1A]/70 dark:stroke-[#F2EFE9]/70"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <line
              x1="520"
              y1="248"
              x2="484"
              y2="268"
              className="stroke-[#1C1B1A]/70 dark:stroke-[#F2EFE9]/70"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />

            {/* Center front closure & placket stitch line */}
            <line
              x1="320"
              y1="100"
              x2="320"
              y2="382"
              className="stroke-[#1C1B1A] dark:stroke-[#F2EFE9]"
              strokeWidth="1.5"
            />
            <line
              x1="312"
              y1="105"
              x2="312"
              y2="360"
              className="stroke-[#4A3525]/45 dark:stroke-[#B5945B]/55"
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
            />

            {/* Waist hem band */}
            <line
              x1="208"
              y1="358"
              x2="432"
              y2="358"
              className="stroke-[#1C1B1A]/70 dark:stroke-[#F2EFE9]/70"
              strokeWidth="1.25"
            />

            {/* Twin Expedition Flap Pockets (dashed construction lines) */}
            <g className="stroke-[#1C1B1A]/75 dark:stroke-[#F2EFE9]/75" fill="none" strokeWidth="1.2">
              {/* Left pocket */}
              <rect x="228" y="252" width="64" height="72" rx="2" strokeDasharray="3 2.5" />
              <path d="M226,252 L294,252 L294,270 L260,276 L226,270 Z" className="fill-[#FAF8F3]/70 dark:fill-[#191613]/60" />
              {/* Right pocket */}
              <rect x="348" y="252" width="64" height="72" rx="2" strokeDasharray="3 2.5" />
              <path d="M346,252 L414,252 L414,270 L380,276 L346,270 Z" className="fill-[#FAF8F3]/70 dark:fill-[#191613]/60" />
            </g>

            {/* Pattern-cutting notches & chalk alignment marks */}
            <g className="stroke-[#B5945B]" strokeWidth="1.5">
              <line x1="204" y1="226" x2="214" y2="226" />
              <line x1="426" y1="226" x2="436" y2="226" />
              <line x1="238" y1="90" x2="241" y2="99" />
              <line x1="402" y1="90" x2="399" y2="99" />
            </g>

            {/* Grainline reference mark on right panel */}
            <g className="stroke-[#4A3525]/55 dark:stroke-[#D4C3A3]/55" strokeWidth="1">
              <line x1="380" y1="138" x2="380" y2="212" strokeDasharray="3 2" />
              <path d="M376,144 L380,136 L384,144" fill="none" />
              <path d="M376,206 L380,214 L384,206" fill="none" />
            </g>
            <text
              x="388"
              y="180"
              className="text-[9px] font-mono tracking-widest fill-[#4A3525]/70 dark:fill-[#D4C3A3]/70"
            >
              {labels.grain}
            </text>
          </g>

          {/* ========================================================== */}
          {/* DASHED GRAPHIC MEASUREMENT INDICATOR LINES                 */}
          {/* ========================================================== */}

          {/* 1. Shoulder width (Top horizontal dashed dimension) */}
          <g>
            {/* Witness lines */}
            <line
              x1="202"
              y1="96"
              x2="202"
              y2="40"
              className="stroke-[#9E5834]/45 dark:stroke-[#D4825A]/45"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1="438"
              y1="96"
              x2="438"
              y2="40"
              className="stroke-[#9E5834]/45 dark:stroke-[#D4825A]/45"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1="202"
              y1="48"
              x2="438"
              y2="48"
              className="stroke-[#9E5834] dark:stroke-[#D4825A]"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              markerStart="url(#dimArrowEnd)"
              markerEnd="url(#dimArrowEnd)"
            />
            <rect
              x="252"
              y="26"
              width="136"
              height="18"
              rx="2"
              className="fill-[#FAF8F3] dark:fill-[#191613]"
            />
            <text
              x="320"
              y="39"
              textAnchor="middle"
              className="text-[11px] font-mono font-semibold fill-[#9E5834] dark:fill-[#D4825A]"
            >
              {labels.shoulder}
            </text>
          </g>

          {/* 2. Chest width (Horizontal dashed line across torso) */}
          <g>
            <line
              x1="208"
              y1="196"
              x2="432"
              y2="196"
              className="stroke-[#9E5834] dark:stroke-[#D4825A]"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              markerStart="url(#dimArrowEnd)"
              markerEnd="url(#dimArrowEnd)"
            />
            <rect
              x="254"
              y="186"
              width="132"
              height="20"
              rx="2"
              className="fill-[#EFECE5] dark:fill-[#24201C]"
            />
            <text
              x="320"
              y="200"
              textAnchor="middle"
              className="text-[11px] font-mono font-semibold fill-[#9E5834] dark:fill-[#D4825A]"
            >
              {labels.chest}
            </text>
          </g>

          {/* 3. Sleeve length (Angled dashed dimension parallel to left sleeve) */}
          <g>
            <line
              x1="196"
              y1="96"
              x2="176"
              y2="84"
              className="stroke-[#9E5834]/45 dark:stroke-[#D4825A]/45"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1="108"
              y1="258"
              x2="88"
              y2="246"
              className="stroke-[#9E5834]/45 dark:stroke-[#D4825A]/45"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1="181"
              y1="88"
              x2="92"
              y2="249"
              className="stroke-[#9E5834] dark:stroke-[#D4825A]"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              markerStart="url(#dimArrowEnd)"
              markerEnd="url(#dimArrowEnd)"
            />
            <rect
              x="28"
              y="146"
              width="112"
              height="20"
              rx="2"
              className="fill-[#FAF8F3] dark:fill-[#191613]"
            />
            <text
              x="84"
              y="160"
              textAnchor="middle"
              className="text-[11px] font-mono font-semibold fill-[#9E5834] dark:fill-[#D4825A]"
            >
              {labels.sleeve}
            </text>
          </g>

          {/* 4. Back length (Right vertical dashed dimension) */}
          <g>
            <line
              x1="372"
              y1="82"
              x2="564"
              y2="82"
              className="stroke-[#9E5834]/40 dark:stroke-[#D4825A]/40"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1="440"
              y1="382"
              x2="564"
              y2="382"
              className="stroke-[#9E5834]/40 dark:stroke-[#D4825A]/40"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1="556"
              y1="84"
              x2="556"
              y2="380"
              className="stroke-[#9E5834] dark:stroke-[#D4825A]"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              markerStart="url(#dimArrowEnd)"
              markerEnd="url(#dimArrowEnd)"
            />
            <rect
              x="498"
              y="302"
              width="116"
              height="20"
              rx="2"
              className="fill-[#FAF8F3] dark:fill-[#191613]"
            />
            <text
              x="556"
              y="316"
              textAnchor="middle"
              className="text-[11px] font-mono font-semibold fill-[#9E5834] dark:fill-[#D4825A]"
            >
              {labels.backLength}
            </text>
          </g>

          {/* 5. Waist / Hem width (Bottom horizontal dashed dimension) */}
          <g>
            <line
              x1="208"
              y1="386"
              x2="208"
              y2="418"
              className="stroke-[#9E5834]/45 dark:stroke-[#D4825A]/45"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1="432"
              y1="386"
              x2="432"
              y2="418"
              className="stroke-[#9E5834]/45 dark:stroke-[#D4825A]/45"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1="210"
              y1="410"
              x2="430"
              y2="410"
              className="stroke-[#9E5834] dark:stroke-[#D4825A]"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              markerStart="url(#dimArrowEnd)"
              markerEnd="url(#dimArrowEnd)"
            />
            <rect
              x="252"
              y="400"
              width="136"
              height="20"
              rx="2"
              className="fill-[#FAF8F3] dark:fill-[#191613]"
            />
            <text
              x="320"
              y="414"
              textAnchor="middle"
              className="text-[11px] font-mono font-semibold fill-[#9E5834] dark:fill-[#D4825A]"
            >
              {labels.hem}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
