import expeditionBackImg from '../assets/images/jacket_cut_expedition_back_1797104150377.jpg';
import crusadeTailoredImg from '../assets/images/jacket_crusade_tailored_1797028289286.jpg';
import fieldExplorerImg from '../assets/images/jacket_field_explorer_1797028289876.jpg';
import horsehideChestnutImg from '../assets/images/jacket_horsehide_chestnut_1797028290523.jpg';
import cowhideMacroImg from '../assets/images/leather_cowhide_distressed_1797104149203.jpg';
import lambskinMacroImg from '../assets/images/leather_lambskin_brown_1797104151349.jpg';
import goatskinMacroImg from '../assets/images/leather_goatskin_seal_1797104150849.jpg';
import raidersFedoraImg from '../assets/images/product_heritage_fedora_1796938589832.jpg';
import crusadeFedoraImg from '../assets/images/fedora_crusade_1938_1797028292118.jpg';
import safariWideFedoraImg from '../assets/images/fedora_safari_wide_brim_1797028292341.jpg';
import leatherFedoraImg from '../assets/images/fedora_leather_aged_1797028291622.jpg';
import rabbitFeltMacroImg from '../assets/images/felt_rabbit_sable_1797104150372.jpg';
import beaverFeltMacroImg from '../assets/images/felt_beaver_pure_1797104151117.jpg';

export const SOCIAL_LINKS = {
  instagram: {
    url: 'https://www.instagram.com/steele.and.jones/',
    handle: '@steele.and.jones',
    label: 'Instagram',
  },
  facebook: {
    url: 'https://www.facebook.com/SteeleandJones',
    handle: 'Steele & Jones',
    label: 'Facebook',
  },
} as const;

export type Language = 'en' | 'es' | 'it';
export type Currency = 'USD' | 'EUR' | 'ARS';
export type GarmentType = 'jacket' | 'fedora';

export interface MaterialOption {
  id: string;
  garment: GarmentType;
  name: Record<Language, string>;
  origin: Record<Language, string>;
  description: Record<Language, string>;
  thickness: Record<Language, string>;
  patina: Record<Language, string>;
  suppleness: Record<Language, string>;
  weatherResistance: Record<Language, string>;
  seasonUse: Record<Language, string>;
  swatchHex: string;
  swatchSecondaryHex: string;
  priceDeltaUsd: number;
  image: string;
}

export interface SilhouetteOption {
  id: string;
  garment: GarmentType;
  name: Record<Language, string>;
  detail: Record<Language, string>;
  image: string;
}

export interface ExtraOption {
  id: string;
  garment: GarmentType;
  name: Record<Language, string>;
  description: Record<Language, string>;
  priceUsd: number;
  defaultSelected?: boolean;
  isMonogram?: boolean;
}

export interface ProcessStep {
  number: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  detail: Record<Language, string>;
  timing: Record<Language, string>;
}

export interface GlobalRegion {
  id: string;
  name: Record<Language, string>;
  cities: Record<Language, string>;
  orders: string;
  transitDays: Record<Language, string>;
  favoriteModel: Record<Language, string>;
  x: number;
  y: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: Record<Language, string>;
  garment: Record<Language, string>;
  quote: Record<Language, string>;
}

export interface FaqItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export const ARS_EXCHANGE_RATE = 1180;
export const EUR_EXCHANGE_RATE = 0.92;

export function formatPrice(amountUsd: number, currency: Currency): string {
  if (currency === 'USD') {
    return `US$ ${amountUsd.toLocaleString('en-US')}`;
  }
  if (currency === 'EUR') {
    const eur = Math.round((amountUsd * EUR_EXCHANGE_RATE) / 5) * 5;
    return `€ ${eur.toLocaleString('en-US')}`;
  }
  const ars = Math.round((amountUsd * ARS_EXCHANGE_RATE) / 1000) * 1000;
  return `ARS $ ${ars.toLocaleString('es-AR')}`;
}

export const BASE_PRICES_USD: Record<GarmentType, number> = {
  jacket: 540,
  fedora: 260,
};

export const SILHOUETTES: SilhouetteOption[] = [
  {
    id: 'expedition-81',
    garment: 'jacket',
    name: {
      en: "Classic '81 Expedition",
      es: "Expedition '81 Clásica",
      it: "Expedition '81 Classica",
    },
    detail: {
      en: 'Action-pleat back, twin gusseted flap pockets, and antique brass side adjustment straps.',
      es: 'Espalda con fuelle de acción, bolsillos fuelle con solapa y hebillas laterales de ajuste.',
      it: 'Schiena con soffietti d’azione, tasche a soffietto con patta e fibbie laterali in ottone brunito.',
    },
    image: expeditionBackImg,
  },
  {
    id: 'crusade-tailored',
    garment: 'jacket',
    name: {
      en: 'Tailored Crusade Cut',
      es: 'Crusade Entallada',
      it: 'Crusade Sagomata',
    },
    detail: {
      en: 'Structured collar profile, concealed storm placket snaps, and a trimmer tailored drape.',
      es: 'Cuello ligeramente más estructurado, broches ocultos en tapeta y silueta contemporánea.',
      it: 'Colletto leggermente più strutturato, bottoni a pressione nascosti sulla patta e taglio sartoriale moderno.',
    },
    image: crusadeTailoredImg,
  },
  {
    id: 'field-aviator',
    garment: 'jacket',
    name: { en: 'Field Explorer', es: 'Field Explorer', it: 'Field Explorer' },
    detail: {
      en: 'Clean shoulder line, zippered chest pockets with antique brass pulls, and everyday travel versatility.',
      es: 'Hombro limpio, bolsillos frontales con cierre de latón y caída versátil para uso diario.',
      it: 'Spalla pulita, tasche frontali con cerniera in ottone anticato e vestibilità versatile per ogni viaggio.',
    },
    image: fieldExplorerImg,
  },
  {
    id: 'raiders-crown',
    garment: 'fedora',
    name: {
      en: 'High Raiders Crown',
      es: 'Copa Raiders Alta',
      it: 'Corona Alta Raiders',
    },
    detail: {
      en: '5.5" straight-sided crown with signature tight front pinch and dimensional 2.75" brim.',
      es: 'Copa recta de 14 cm con pellizco frontal marcado y ala dimensional de 7 cm.',
      it: 'Corona dritta da 14 cm con pizzico frontale deciso e tesa dimensionale da 7 cm.',
    },
    image: raidersFedoraImg,
  },
  {
    id: 'crusade-pinch',
    garment: 'fedora',
    name: {
      en: 'Classic 1938 Pinch',
      es: 'Pellizco Clásico 1938',
      it: 'Pizzico Classico 1938',
    },
    detail: {
      en: 'Refined tapered silhouette with hand-sewn 38 mm dark espresso grosgrain ribbon.',
      es: 'Perfil estilizado de transición suave y cinta grosgrain marrón oscuro de 38 mm.',
      it: 'Profilo affusolato dalla linea morbida e nastro in gros-grain marrone scuro da 38 mm cucito a mano.',
    },
    image: crusadeFedoraImg,
  },
  {
    id: 'safari-brim',
    garment: 'fedora',
    name: {
      en: 'Wide-Brim Field Fedora',
      es: 'Expedición Ala Amplia',
      it: 'Fedora da Spedizione Tesa Ampia',
    },
    detail: {
      en: 'Steam-blocked 3" brim designed for balanced sun protection and open-road travel.',
      es: 'Ala de 7,5 cm moldeada a vapor para mayor protección solar y lluvia ligera.',
      it: 'Tesa da 7,5 cm modellata a vapore per una maggiore protezione dal sole e dalla pioggia leggera.',
    },
    image: safariWideFedoraImg,
  },
];

export const MATERIALS: MaterialOption[] = [
  {
    id: 'cowhide-distressed',
    garment: 'jacket',
    name: {
      en: 'Distressed Full-Grain Cowhide',
      es: 'Cuero Vacuno Distressed',
      it: 'Pelle Bovina Pieno Fiore Invecchiata',
    },
    origin: {
      en: 'Artisanal Tannery · Argentina',
      es: 'Curtiembre artesanal · Argentina',
      it: 'Conceria artigianale · Argentina',
    },
    description: {
      en: 'Vegetable-tanned full-grain hide hand-rubbed for instant depth, resilience, and organic grain.',
      es: 'Plena flor curtido vegetal con acabado envejecido a mano. Robusto, con veta orgánica y carácter inmediato.',
      it: 'Pieno fiore a concia vegetale invecchiata a mano. Robusta, con grana organica e carattere immediato.',
    },
    thickness: {
      en: '1.2 – 1.3 mm · Medium-heavy drape',
      es: '1,2 – 1,3 mm · Estructura media-alta',
      it: '1,2 – 1,3 mm · Struttura medio-alta',
    },
    patina: {
      en: 'Rich high-contrast crease patina',
      es: 'Pátina intensa en pliegues',
      it: 'Patina intensa sulle pieghe',
    },
    suppleness: {
      en: 'Medium break-in (3–4 weeks)',
      es: 'Ablandado medio (3–4 semanas)',
      it: 'Ammorbidimento medio (3–4 settimane)',
    },
    weatherResistance: {
      en: 'High wind & abrasion shield',
      es: 'Alta resistencia a viento y roce',
      it: 'Alta resistenza a vento e abrasione',
    },
    seasonUse: {
      en: 'Autumn, mild winter & travel',
      es: 'Otoño, invierno moderado y viaje',
      it: 'Autunno, inverno mite e viaggio',
    },
    swatchHex: '#4A3123',
    swatchSecondaryHex: '#7A4E33',
    priceDeltaUsd: 0,
    image: cowhideMacroImg,
  },
  {
    id: 'lambskin-brown',
    garment: 'jacket',
    name: {
      en: 'Supple Dark Brown Lambskin',
      es: 'Cordero Suave Marrón',
      it: 'Morbido Agnello Marrone Scuro',
    },
    origin: {
      en: 'Patagonian Selection · Fine Grain',
      es: 'Selección patagónica · Grano fino',
      it: 'Selezione patagonica · Grana fine',
    },
    description: {
      en: 'Buttery hand-feel and fluid drape faithful to the original 1981 screen silhouette from day one.',
      es: 'Tacto mantecoso y caída liviana fiel al corte cinematográfico original de 1981. Cómoda desde el primer día.',
      it: 'Tatto vellutato e caduta leggera fedele al taglio cinematografico originale del 1981. Comoda fin dal primo giorno.',
    },
    thickness: {
      en: '0.9 – 1.0 mm · Lightweight drape',
      es: '0,9 – 1,0 mm · Caída liviana',
      it: '0,9 – 1,0 mm · Caduta leggera',
    },
    patina: {
      en: 'Warm satin heritage sheen',
      es: 'Brillo cálido satinado',
      it: 'Calda lucentezza satinata',
    },
    suppleness: {
      en: 'Soft & fluid from day one',
      es: 'Suave y flexible desde el día 1',
      it: 'Morbido e fluido dal giorno 1',
    },
    weatherResistance: {
      en: 'Light drizzle & breathable',
      es: 'Lluvia ligera y muy respirable',
      it: 'Pioggia leggera e traspirante',
    },
    seasonUse: {
      en: 'Spring, autumn & indoor-outdoor',
      es: 'Primavera, otoño y uso diario',
      it: 'Primavera, autunno e uso quotidiano',
    },
    swatchHex: '#5C3A28',
    swatchSecondaryHex: '#3D261A',
    priceDeltaUsd: 45,
    image: lambskinMacroImg,
  },
  {
    id: 'horsehide-vintage',
    garment: 'jacket',
    name: {
      en: 'Vintage Chestnut Horsehide',
      es: 'Cuero Caballo Vintage',
      it: 'Pelle di Cavallo Vintage Castano',
    },
    origin: {
      en: 'Heritage Tannery · Small Batch',
      es: 'Curtiembre tradicional · Lote limitado',
      it: 'Conceria tradizionale · Lotto limitato',
    },
    description: {
      en: 'Dense aviation-grade horsehide that molds to your posture over decades. Built for a lifetime.',
      es: 'Fibra densa de herencia aeronáutica que se amolda al cuerpo con los años. Una pieza para toda la vida.',
      it: 'Fibra densa di tradizione aeronautica che si modella al corpo negli anni. Un capo per tutta la vita.',
    },
    thickness: {
      en: '1.3 – 1.4 mm · Heirloom weight',
      es: '1,3 – 1,4 mm · Máxima durabilidad',
      it: '1,3 – 1,4 mm · Massima durabilità',
    },
    patina: {
      en: 'Deep cognac undertones over time',
      es: 'Tono cognac profundo al uso',
      it: 'Toni cognac profondi con l’uso',
    },
    suppleness: {
      en: 'Firm & molds to your posture',
      es: 'Firme; toma tu forma con el uso',
      it: 'Strutturato; si modella su di te',
    },
    weatherResistance: {
      en: 'Heavy rain & storm resilient',
      es: 'Máxima protección ante lluvia y viento',
      it: 'Massima protezione da pioggia e vento',
    },
    seasonUse: {
      en: 'Cool weather, riding & decades',
      es: 'Clima frío, ruta y herencia',
      it: 'Clima fresco, viaggio e collezione',
    },
    swatchHex: '#6E3C24',
    swatchSecondaryHex: '#3B1E12',
    priceDeltaUsd: 130,
    image: horsehideChestnutImg,
  },
  {
    id: 'goatskin-seal',
    garment: 'jacket',
    name: {
      en: 'Dark Seal Aged Goatskin',
      es: 'Cabra Envejecida Dark Seal',
      it: 'Capra Invecchiata Dark Seal',
    },
    origin: {
      en: 'Natural Pebble Grain · Weather-Resistant',
      es: 'Grano granulado natural · Resistente al agua',
      it: 'Grana martellata naturale · Idrorepellente',
    },
    description: {
      en: 'Balanced strength-to-weight ratio with distinctive natural pebble grain and breathable comfort.',
      es: 'Equilibrio exacto entre ligereza y resistencia a la abrasión. Textura granulada sutil y respirable.',
      it: 'Equilibrio perfetto tra leggerezza e resistenza all’abrasione. Trama granulata naturale e traspirante.',
    },
    thickness: {
      en: '1.1 mm · All-season balance',
      es: '1,1 mm · Equilibrio todo clima',
      it: '1,1 mm · Equilibrio quattro stagioni',
    },
    patina: {
      en: 'Even, understated matte patina',
      es: 'Envejecimiento uniforme y sobrio',
      it: 'Invecchiamento opaco uniforme e sobrio',
    },
    suppleness: {
      en: 'Supple yet scratch-resistant',
      es: 'Flexible y resistente a rayones',
      it: 'Flessibile e resistente ai graffi',
    },
    weatherResistance: {
      en: 'Naturally water-repellent grain',
      es: 'Grano naturalmente hidrofugado',
      it: 'Grana naturalmente idrorepellente',
    },
    seasonUse: {
      en: 'True 4-season versatility',
      es: 'Versatilidad real las 4 estaciones',
      it: 'Versatilità reale 4 stagioni',
    },
    swatchHex: '#362720',
    swatchSecondaryHex: '#5A4032',
    priceDeltaUsd: 75,
    image: goatskinMacroImg,
  },
  {
    id: 'rabbit-felt-sable',
    garment: 'fedora',
    name: {
      en: 'Sable Rabbit Fur Felt',
      es: 'Fieltro de Conejo Sable',
      it: 'Feltro di Coniglio Zibellino',
    },
    origin: {
      en: '100% European Fur Felt · Hand-Blocked',
      es: 'Fieltro europeo 100% pelo · Moldeado a mano',
      it: '100% pelo europeo · Modellato a mano',
    },
    description: {
      en: 'Velvety finish, resilient rain memory, and authentic dark sable expedition tone.',
      es: 'Tacto aterciopelado, memoria estructural ante la lluvia ligera y tono marrón sable clásico de expedición.',
      it: 'Finitura vellutata, memoria elastica sotto la pioggia leggera e classico tono zibellino da spedizione.',
    },
    thickness: {
      en: '120 g · Supple crown body',
      es: '120 g · Cuerpo flexible',
      it: '120 g · Corpo flessibile',
    },
    patina: {
      en: 'Softens gracefully along the brim',
      es: 'Suavidad progresiva en el ala',
      it: 'Morbidezza progressiva lungo la tesa',
    },
    suppleness: {
      en: 'Velvety & responsive pinch',
      es: 'Aterciopelado y dócil al tacto',
      it: 'Vellutato e facile da modellare',
    },
    weatherResistance: {
      en: 'Good light-rain memory',
      es: 'Buena memoria ante lluvia leve',
      it: 'Buona tenuta alla pioggia leggera',
    },
    seasonUse: {
      en: 'Everyday expedition & travel',
      es: 'Uso diario y viajes frecuentes',
      it: 'Uso quotidiano e viaggi frequenti',
    },
    swatchHex: '#3D2B22',
    swatchSecondaryHex: '#261A14',
    priceDeltaUsd: 0,
    image: rabbitFeltMacroImg,
  },
  {
    id: 'aged-leather-fedora',
    garment: 'fedora',
    name: {
      en: 'Aged Distressed Leather',
      es: 'Cuero Vacuno Envejecido',
      it: 'Pelle Bovina Invecchiata',
    },
    origin: {
      en: 'Selected Argentine Hide · Water-Repellent',
      es: 'Cuero argentino seleccionado · Hidrofugado',
      it: 'Cuoio argentino selezionato · Idrorepellente',
    },
    description: {
      en: 'Full matte cowhide fedora sewn with waxed thread and reinforced crown for rugged weather.',
      es: 'Sombrero fedora íntegro en cuero vacuno mate, cosido con hilo encerado y copa reforzada para clima exigente.',
      it: 'Cappello fedora interamente in pelle bovina opaca, cucito con filo cerato e corona rinforzata per climi impegnativi.',
    },
    thickness: {
      en: '1.1 mm · Structured profile',
      es: '1,1 mm · Estructura firme',
      it: '1,1 mm · Profilo strutturato',
    },
    patina: {
      en: 'Distinctive travel wear marks',
      es: 'Marcas nobles de viaje',
      it: 'Segni autentici di viaggio',
    },
    suppleness: {
      en: 'Structured & pack-tolerant',
      es: 'Firme y resistente al equipaje',
      it: 'Strutturato e resistente in valigia',
    },
    weatherResistance: {
      en: 'Water-repellent waxed hide',
      es: 'Cuero hidrofugado y muy robusto',
      it: 'Pelle idrorepellente molto robusta',
    },
    seasonUse: {
      en: 'Rugged outdoors & trail wear',
      es: 'Campo, viento y clima exigente',
      it: 'Escursioni, vento e clima duro',
    },
    swatchHex: '#63412C',
    swatchSecondaryHex: '#432B1D',
    priceDeltaUsd: 35,
    image: leatherFedoraImg,
  },
  {
    id: 'beaver-felt-sand',
    garment: 'fedora',
    name: {
      en: '100% Pure Beaver Fur Felt',
      es: 'Fieltro de Castor Puro',
      it: '100% Puro Feltro di Castoro',
    },
    origin: {
      en: 'Archival Millinery Grade · Atelier Edition',
      es: 'Calidad sombrerería de archivo · Edición atelier',
      it: 'Cappelleria d’archivio · Edizione atelier',
    },
    description: {
      en: 'Superior natural water resistance and unmatched density, hand-blocked on cedar to your millimeter measurement.',
      es: 'Impermeabilidad natural superior y densidad incomparable. Hormado en cedro según tu contorno exacto en milímetros.',
      it: 'Impermeabilità naturale superiore e densità impareggiabile. Modellato su forma in cedro al millimetro esatto.',
    },
    thickness: {
      en: '140 g · Archival density',
      es: '140 g · Densidad suprema',
      it: '140 g · Densità d’archivio',
    },
    patina: {
      en: 'Holds shape across generations',
      es: 'Conserva forma por generaciones',
      it: 'Mantiene la forma per generazioni',
    },
    suppleness: {
      en: 'Dense satin-smooth felt',
      es: 'Denso, sedoso y sin deformarse',
      it: 'Denso, setoso e indeformabile',
    },
    weatherResistance: {
      en: 'Naturally storm-proof & sheds water',
      es: 'Impermeabilidad natural superior',
      it: 'Impermeabilità naturale superiore',
    },
    seasonUse: {
      en: 'Collector heirloom & heavy rain',
      es: 'Pieza de colección y lluvia intensa',
      it: 'Capo da collezione e pioggia forte',
    },
    swatchHex: '#4F392A',
    swatchSecondaryHex: '#82644C',
    priceDeltaUsd: 165,
    image: beaverFeltMacroImg,
  },
];

export const EXTRAS: ExtraOption[] = [
  {
    id: 'mockup-toile',
    garment: 'jacket',
    name: {
      en: 'Worldwide Canvas Mock-Up Jacket Included',
      es: 'Envío de Campera de Prueba (Mock-Up) incluido',
      it: 'Giacca Prova in Tela (Toile) inclusa nel mondo',
    },
    description: {
      en: 'We tailor and ship a canvas fitting toile to confirm shoulders, chest, and sleeves before cutting leather.',
      es: 'Confeccionamos y enviamos la prenda de tela previa para validar hombros, pecho y mangas antes de cortar el cuero.',
      it: 'Realizziamo e spediamo un capo prova in tela per verificare spalle, torace e maniche prima di tagliare la pelle.',
    },
    priceUsd: 0,
    defaultSelected: true,
  },
  {
    id: 'lining-upgrade',
    garment: 'jacket',
    name: {
      en: 'Combed Cotton Body & Satin Sleeve Lining',
      es: 'Forro interior de algodón peinado y mangas en satén',
      it: 'Fodera interna in cotone pettinato e maniche in raso',
    },
    description: {
      en: 'Breathable brushed cotton across the body paired with smooth satin sleeves and twin interior pockets.',
      es: 'Respirabilidad natural en el torso con deslizamiento fluido en las mangas. Dos bolsillos internos reforzados.',
      it: 'Traspirabilità naturale sul busto abbinata alla scorrevolezza del raso nelle maniche. Due tasche interne rinforzate.',
    },
    priceUsd: 35,
    defaultSelected: true,
  },
  {
    id: 'monogram-jacket',
    garment: 'jacket',
    name: {
      en: 'Debossed Monogram on Interior Leather Patch',
      es: 'Iniciales grabadas en etiqueta de cuero interior',
      it: 'Iniziali incise a fuoco su etichetta interna in pelle',
    },
    description: {
      en: 'Heat-debossed in solid brass die with up to 3 initials and craft year inside the breast pocket.',
      es: 'Grabado a calor en cuño de bronce con hasta 3 iniciales y año de confección en el bolsillo interno.',
      it: 'Incisione a caldo con punzone in ottone fino a 3 iniziali e anno di realizzazione nella tasca interna.',
    },
    priceUsd: 25,
    defaultSelected: false,
    isMonogram: true,
  },
  {
    id: 'brass-hardware',
    garment: 'jacket',
    name: {
      en: 'Solid Antique Brass Zipper & Side Buckles',
      es: 'Cierre y hebillas en latón envejecido macizo',
      it: 'Cerniera e fibbie laterali in ottone massiccio anticato',
    },
    description: {
      en: 'Heavy-gauge antique bronze zipper paired with solid cast side-cinch buckles.',
      es: 'Cremallera metálica de doble riel tono bronce viejo y hebillas fundidas resistentes a la corrosión.',
      it: 'Zip metallica a doppio cursore color bronzo antico abbinata a fibbie laterali fuse resistenti alla corrosione.',
    },
    priceUsd: 30,
    defaultSelected: false,
  },
  {
    id: 'hat-sizing-kit',
    garment: 'fedora',
    name: {
      en: 'Precision Head-Circumference Sizing Kit',
      es: 'Guía y kit de medición exacta de contorno',
      it: 'Guida e protocollo di misurazione millimetrica',
    },
    description: {
      en: 'Live consultation and millimeter oval-profile calibration for effortless all-day balance.',
      es: 'Asesoría en vivo y protocolo milimétrico (cm / pulgadas) para replicar la forma oval exacta de tu cabeza.',
      it: 'Consulenza dal vivo e calibrazione millimetrica (cm / pollici) per replicare l’esatta forma ovale della testa.',
    },
    priceUsd: 0,
    defaultSelected: true,
  },
  {
    id: 'monogram-fedora',
    garment: 'fedora',
    name: {
      en: 'Gold-Leaf Initials on Leather Sweatband',
      es: 'Iniciales grabadas en tafilete de cuero interior',
      it: 'Iniziali in foglia d’oro sul marocchino interno in pelle',
    },
    description: {
      en: 'Hand-stamped onto the vegetable-tanned roan leather sweatband with your initials.',
      es: 'Estampado artesanal sobre banda interior de badana curtida vegetal con tus iniciales.',
      it: 'Punzonatura artigianale con le tue iniziali sulla fascia interna in pelle conciata al vegetale.',
    },
    priceUsd: 20,
    defaultSelected: false,
    isMonogram: true,
  },
  {
    id: 'travel-hatbox',
    garment: 'fedora',
    name: {
      en: 'Archival Travel Hatbox with Cedar Insert',
      es: 'Caja rígida de archivo y viaje con cedro',
      it: 'Cappelliera rigida da viaggio e archivio in cedro',
    },
    description: {
      en: 'Rigid raw-linen archival hatbox with internal brim rest to protect shape during long-haul flights.',
      es: 'Estuche protector rígido forrado en lino crudo con aro de madera para conservar el ala en vuelos largos.',
      it: 'Custodia protettiva rigida rivestita in lino grezzo con supporto in legno per preservare la tesa in viaggio.',
    },
    priceUsd: 55,
    defaultSelected: false,
  },
  {
    id: 'vintage-ribbon',
    garment: 'fedora',
    name: {
      en: 'Hand-Tacked French Grosgrain Ribbon',
      es: 'Cinta grosgrain francesa tejida a mano',
      it: 'Nastro francese in gros-grain cucito a mano',
    },
    description: {
      en: 'Hand-stitched classic bow without adhesives and optional subtle brim edge binding.',
      es: 'Terminación con moño clásico cosido a mano sin pegamentos y borde de ala ribeteado opcional.',
      it: 'Fiocco classico cucito a mano senza colle e bordatura opzionale lungo il profilo della tesa.',
    },
    priceUsd: 30,
    defaultSelected: false,
  },
];

export const MOCKUP_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: {
      en: 'Configuration & Deposit',
      es: 'Configuración y Seña',
      it: 'Configurazione e Acconto',
    },
    summary: {
      en: 'Choose your silhouette, hide, lining, and hardware with our master cutter. Reserve your atelier slot with a 40% deposit.',
      es: 'Eliges el modelo, tipo de cuero, forro y acabados junto a nuestro sastre. Reservas tu lugar en el taller con una seña del 40%.',
      it: 'Scegli modello, pelle, fodera e finiture insieme al nostro sarto. Prenoti il tuo posto in atelier con un acconto del 40%.',
    },
    detail: {
      en: 'We send a clear visual guide to record 6 baseline measurements from home in under five minutes.',
      es: 'Te enviamos una guía visual simple para tomar 6 medidas base desde casa en menos de cinco minutos.',
      it: 'Ti inviamo una guida visiva semplice per rilevare 6 misure base da casa in meno di cinque minuti.',
    },
    timing: { en: 'Days 1 – 3', es: 'Día 1 – 3', it: 'Giorni 1 – 3' },
  },
  {
    number: '02',
    title: {
      en: 'Worldwide Mock-Up Jacket Dispatch',
      es: 'Envío de Campera de Prueba (Toile)',
      it: 'Spedizione della Giacca Prova (Toile)',
    },
    summary: {
      en: 'We draft your personal pattern and ship a cotton canvas toile mock-up jacket anywhere in the world.',
      es: 'Trazamos tu patrón individual y enviamos a cualquier país una campera de prueba en lona de algodón con tus medidas estimadas.',
      it: 'Tracciamo il tuo cartamodello personale e spediamo ovunque nel mondo una giacca prova in tela di cotone.',
    },
    detail: {
      en: 'Dispatched via DHL Express with door-to-door tracking. No leather is cut until this fit is signed off.',
      es: 'Viaja por DHL Express con seguimiento puerta a puerta. No cortamos un solo centímetro de cuero hasta validar este calce.',
      it: 'Viaggia con DHL Express e tracciamento porta a porta. Non tagliamo nemmeno un centimetro di pelle finché la vestibilità non è approvata.',
    },
    timing: { en: 'Week 2', es: 'Semana 2', it: 'Settimana 2' },
  },
  {
    number: '03',
    title: {
      en: 'Live Fitting Review',
      es: 'Ajuste en Vivo',
      it: 'Verifica Vestibilità dal Vivo',
    },
    summary: {
      en: 'Try the toile on at home, send photos or a brief video, and we dial in shoulders, sleeves, chest, and back length to the millimeter.',
      es: 'Te pruebas la toile en casa, nos envías fotos o un video breve y calibramos milimétricamente hombros, mangas, pecho y largo.',
      it: 'Indossi la toile a casa, ci invii foto o un breve video e calibriamo al millimetro spalle, maniche, torace e lunghezza.',
    },
    detail: {
      en: 'We verify arm mobility, collar roll, and layering ease depending on whether you wear shirts or knitwear underneath.',
      es: 'Revisamos rango de movimiento al levantar los brazos, caída del cuello y holgura según si la usarás con camisa o suéter.',
      it: 'Controlliamo la libertà di movimento delle braccia, la caduta del collo e il margine per camicie o maglieria.',
    },
    timing: { en: 'Week 3', es: 'Semana 3', it: 'Settimana 3' },
  },
  {
    number: '04',
    title: {
      en: 'Final Leather Craft & Delivery',
      es: 'Confección Final en Cuero',
      it: 'Confezione Finale in Pelle',
    },
    summary: {
      en: 'Every adjustment transfers to your master pattern; we hand-cut your chosen hide and courier your finished garment insured.',
      es: 'Trasladamos cada corrección al molde maestro, cortamos tu cuero seleccionado a mano y enviamos la prenda definitiva asegurada.',
      it: 'Trasferiamo ogni correzione sul cartamodello definitivo, tagliamo a mano la pelle scelta e spediamo il capo finito assicurato.',
    },
    detail: {
      en: 'Your finalized pattern remains archived under your client code for effortless future commissions.',
      es: 'Conservamos tu patrón archivado con código propio para futuros pedidos sin necesidad de repetir la prueba.',
      it: 'Conserviamo il tuo cartamodello in archivio con codice dedicato per ordini futuri senza ripetere la prova.',
    },
    timing: { en: 'Weeks 5 – 6', es: 'Semana 5 – 6', it: 'Settimane 5 – 6' },
  },
];

export const GLOBAL_REGIONS: GlobalRegion[] = [
  {
    id: 'usa',
    name: {
      en: 'United States & Canada',
      es: 'Estados Unidos y Canadá',
      it: 'Stati Uniti e Canada',
    },
    cities: {
      en: 'New York, Seattle, Austin, Toronto',
      es: 'Nueva York, Seattle, Austin, Toronto',
      it: 'New York, Seattle, Austin, Toronto',
    },
    orders: '760+',
    transitDays: {
      en: '4–6 days via DHL Express',
      es: '4–6 días vía DHL Express',
      it: '4–6 giorni via DHL Express',
    },
    favoriteModel: {
      en: "Expedition '81 in Brown Lambskin",
      es: "Expedition '81 en Cordero Marrón",
      it: "Expedition '81 in Agnello Marrone",
    },
    x: 212,
    y: 128,
  },
  {
    id: 'europe',
    name: { en: 'Europe', es: 'Europa', it: 'Europa' },
    cities: {
      en: 'London, Zurich, Munich, Madrid',
      es: 'Londres, Zúrich, Múnich, Madrid',
      it: 'Londra, Zurigo, Monaco, Milano',
    },
    orders: '520+',
    transitDays: {
      en: '5–7 days via DHL / FedEx',
      es: '5–7 días vía DHL / FedEx',
      it: '5–7 giorni via DHL / FedEx',
    },
    favoriteModel: {
      en: 'Vintage Horsehide + Sable Fedora',
      es: 'Cuero Caballo Vintage + Fedora Sable',
      it: 'Pelle di Cavallo Vintage + Fedora Zibellino',
    },
    x: 492,
    y: 104,
  },
  {
    id: 'japan',
    name: { en: 'Japan & Asia', es: 'Japón y Asia', it: 'Giappone e Asia' },
    cities: {
      en: 'Tokyo, Kyoto, Osaka, Singapore',
      es: 'Tokio, Kioto, Osaka, Singapur',
      it: 'Tokyo, Kyoto, Osaka, Singapore',
    },
    orders: '220+',
    transitDays: {
      en: '6–8 days via DHL Express',
      es: '6–8 días vía DHL Express',
      it: '6–8 giorni via DHL Express',
    },
    favoriteModel: {
      en: 'Tailored Crusade in Dark Seal Goatskin',
      es: 'Crusade Entallada en Cabra Dark Seal',
      it: 'Crusade Sagomata in Capra Dark Seal',
    },
    x: 808,
    y: 138,
  },
  {
    id: 'australia',
    name: {
      en: 'Australia & Oceania',
      es: 'Australia y Oceanía',
      it: 'Australia e Oceania',
    },
    cities: {
      en: 'Sydney, Melbourne, Brisbane, Auckland',
      es: 'Sídney, Melbourne, Brisbane, Auckland',
      it: 'Sydney, Melbourne, Brisbane, Auckland',
    },
    orders: '120+',
    transitDays: {
      en: '6–8 days via DHL / FedEx',
      es: '6–8 días vía DHL / FedEx',
      it: '6–8 giorni via DHL / FedEx',
    },
    favoriteModel: {
      en: 'Field Explorer + Wide-Brim Fedora',
      es: 'Field Explorer + Fedora Ala Amplia',
      it: 'Field Explorer + Fedora Tesa Ampia',
    },
    x: 822,
    y: 316,
  },
  {
    id: 'latam',
    name: {
      en: 'Latin America & Flagship Atelier',
      es: 'Latinoamérica y Taller Central',
      it: 'America Latina e Atelier Centrale',
    },
    cities: {
      en: 'Buenos Aires, Santiago, Mexico City, São Paulo',
      es: 'Buenos Aires, Santiago, CDMX, São Paulo',
      it: 'Buenos Aires, Santiago, Città del Messico, San Paolo',
    },
    orders: '220+',
    transitDays: {
      en: '2–5 days or in-atelier fitting',
      es: '2–5 días o prueba presencial',
      it: '2–5 giorni o prova in atelier',
    },
    favoriteModel: {
      en: 'Bespoke Distressed Cowhide',
      es: 'Cuero Vacuno Distressed a medida',
      it: 'Pelle Bovina Invecchiata su misura',
    },
    x: 312,
    y: 306,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'marcus',
    name: 'Marcus Vance',
    location: {
      en: 'Seattle, United States',
      es: 'Seattle, Estados Unidos',
      it: 'Seattle, Stati Uniti',
    },
    garment: {
      en: "Expedition '81 Jacket · Brown Lambskin",
      es: "Campera Expedition '81 · Cordero Marrón",
      it: "Giacca Expedition '81 · Agnello Marrone",
    },
    quote: {
      en: 'I hesitated ordering a leather jacket from another hemisphere with broad shoulders and long arms. The canvas mock-up eliminated every doubt: we refined 1.5 cm on the sleeves and 2 cm across the back. When the lambskin arrived, the drape felt tailored in person.',
      es: 'Tenía dudas de encargar una campera de cuero a miles de kilómetros por mis hombros anchos y brazos largos. La campera de prueba en lona cambió todo: ajustamos 1,5 cm en mangas y 2 cm en espalda. Cuando llegó la versión en cordero, el calce parecía hecho por un sastre en persona.',
      it: 'Ero incerto all’idea di ordinare una giacca in pelle dall’altro emisfero avendo spalle larghe e braccia lunghe. La giacca prova in tela ha dissipato ogni dubbio: abbiamo regolato 1,5 cm sulle maniche e 2 cm sulla schiena. Quando è arrivata in agnello, vestiva come fatta da un sarto dal vivo.',
    },
  },
  {
    id: 'kenji',
    name: 'Kenji Takahashi',
    location: { en: 'Tokyo, Japan', es: 'Tokio, Japón', it: 'Tokyo, Giappone' },
    garment: {
      en: 'Crusade Jacket · Horsehide + Sable Fedora',
      es: 'Campera Crusade · Cuero Caballo + Fedora Sable',
      it: 'Giacca Crusade · Pelle di Cavallo + Fedora Zibellino',
    },
    quote: {
      en: 'Having collected heritage outerwear for fifteen years, Steele & Jones stitching rivals the finest bespoke workshops. The horsehide grain has extraordinary depth, and the sable fedora arrived blocked to my exact 58.5 cm profile.',
      es: 'Colecciono chaquetas vintage hace quince años y el nivel de costura de Steele & Jones está a la par de los mejores talleres artesanales. El cuero de caballo tiene un grano profundo impecable y el sombrero fedora llegó hormado al milímetro exacto de mis 58,5 cm.',
      it: 'Colleziono giacche vintage da quindici anni e le cuciture di Steele & Jones rivaleggiano con i migliori laboratori artigianali. La pelle di cavallo ha una profondità straordinaria e il fedora zibellino è arrivato modellato al millimetro esatto sui miei 58,5 cm.',
    },
  },
  {
    id: 'henrik',
    name: 'Henrik Lindqvist',
    location: { en: 'Zurich, Switzerland', es: 'Zúrich, Suiza', it: 'Zurigo, Svizzera' },
    garment: {
      en: "Expedition '81 Jacket · Distressed Cowhide",
      es: "Campera Expedition '81 · Vacuno Distressed",
      it: "Giacca Expedition '81 · Pelle Bovina Invecchiata",
    },
    quote: {
      en: 'From our fitting review in the canvas toile to the DHL parcel at my door took five weeks flat. The distressed cowhide never looks contrived—it carries the quiet weight and solid brass finish of an heirloom piece.',
      es: 'Desde la videollamada con la toile puesta hasta la caja de DHL en mi puerta pasaron cinco semanas exactas. El acabado envejecido del cuero vacuno no se ve artificial: parece una pieza heredada con historia real y herrajes sólidos.',
      it: 'Dalla videochiamata con la tela di prova al pacco DHL davanti alla mia porta sono passate cinque settimane esatte. La finitura invecchiata della pelle bovina non appare mai artificiale: ha il peso autentico e le parti in ottone di un capo tramandato nel tempo.',
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'production-time',
    question: {
      en: 'How long does the full bespoke process take with the mock-up?',
      es: '¿Cuánto demora el proceso completo con la campera de prueba?',
      it: 'Quanto dura l’intero processo su misura con la giacca prova?',
    },
    answer: {
      en: 'Drafting and dispatching your canvas toile takes 10–14 days. Once we finalize fit adjustments together, cutting and tailoring the finished leather jacket takes 3 additional weeks. Custom hand-blocked fedoras ship in 2–3 weeks.',
      es: 'La confección y envío de la campera de prueba (toile) toma entre 10 y 14 días. Una vez que revisamos las fotos del calce juntos, cortamos y confeccionamos la campera definitiva en cuero en un plazo de 3 semanas adicionales. Los sombreros fedora se entregan en 2 a 3 semanas.',
      it: 'La realizzazione e spedizione della giacca prova (toile) richiede dai 10 ai 14 giorni. Una volta approvate le regolazioni di vestibilità insieme, il taglio e la confezione della giacca finale in pelle richiedono altre 3 settimane. I cappelli fedora su misura vengono spediti in 2–3 settimane.',
    },
  },
  {
    id: 'international-shipping',
    question: {
      en: 'How do international DHL and FedEx deliveries work?',
      es: '¿Cómo funcionan los envíos internacionales con DHL y FedEx?',
      it: 'Come funzionano le spedizioni internazionali con DHL e FedEx?',
    },
    answer: {
      en: 'We ship from our Buenos Aires atelier to over 40 countries via insured DHL Express and FedEx Priority with end-to-end tracking. Average transit is 4–7 business days to the US, Europe, Japan, and Australia.',
      es: 'Despachamos desde nuestro taller en Buenos Aires a más de 40 países mediante DHL Express y FedEx Priority con seguro total y código de seguimiento en tiempo real. El tránsito promedio es de 4 a 7 días hábiles a EE.UU., Europa, Japón y Oceanía.',
      it: 'Spediamo dal nostro atelier di Buenos Aires in oltre 40 paesi tramite DHL Express e FedEx Priority assicurati con tracciamento completo. Il transito medio è di 4–7 giorni lavorativi verso Stati Uniti, Europa, Giappone e Australia.',
    },
  },
  {
    id: 'leather-care',
    question: {
      en: 'How should I care for the leather so it develops a rich patina?',
      es: '¿Qué cuidados necesita el cuero para envejecer correctamente?',
      it: 'Come prendersi cura della pelle affinché sviluppi una patina ricca?',
    },
    answer: {
      en: 'Hang your jacket on a wide wooden shoulder hanger and allow natural air drying at room temperature after rain. Condition sparingly once or twice a year with a neutral beeswax balm—avoid silicones and direct heat.',
      es: 'Usa una percha ancha de madera para preservar la línea del hombro y deja secar la prenda a temperatura ambiente si se humedece bajo lluvia. Una o dos veces al año aplica una capa mínima de crema neutra a base de cera de abejas; nunca utilices siliconas ni calor directo.',
      it: 'Utilizza una gruccia larga in legno per preservare la linea delle spalle e lascia asciugare il capo a temperatura ambiente dopo la pioggia. Nutri la pelle una o due volte l’anno con poco balsamo neutro a base di cera d’api, evitando siliconi e fonti di calore diretto.',
    },
  },
  {
    id: 'mockup-cost',
    question: {
      en: 'Does the mock-up jacket cost extra, and do I need to return it?',
      es: '¿La campera de prueba tiene costo extra o debo devolverla?',
      it: 'La giacca prova ha un costo aggiuntivo o va restituita?',
    },
    answer: {
      en: 'The canvas toile fitting is included with your custom jacket commission. You do not need to mail it back—you can even mark adjustments directly on the cloth with chalk or tape for our fitting review.',
      es: 'El servicio de prueba en toile viene incluido en tu pedido a medida de campera. No necesitas devolverla: puedes marcar notas directamente con lápiz o cinta sobre la tela si lo deseas para enviarnos las fotografías del ajuste.',
      it: 'Il servizio di prova in tela è incluso nel tuo ordine su misura. Non è necessario restituirla: puoi persino annotare le modifiche direttamente sul tessuto con gesso o nastro prima di inviarci le foto.',
    },
  },
  {
    id: 'customs-and-duties',
    question: {
      en: 'How are customs paperwork and combined Jacket + Fedora shipments handled?',
      es: '¿Cómo se manejan aduana y los envíos combinados de Campera + Sombrero?',
      it: 'Come vengono gestite dogana e spedizioni combinate Giacca + Fedora?',
    },
    answer: {
      en: 'If you commission both a jacket and a fedora together, we consolidate the final dispatch in one reinforced DHL/FedEx parcel to reduce international freight. Each shipment includes itemized commercial export documentation; any local import VAT or duties are assessed by your destination country upon arrival.',
      es: 'Si encargas campera y sombrero juntos, consolidamos el envío definitivo en una sola caja reforzada por DHL/FedEx para optimizar el flete internacional. Cada despacho viaja con documentación comercial detallada; eventuales tasas o IVA de importación dependen de la aduana de tu país al recibirlo.',
      it: 'Se ordini giacca e fedora insieme, consolidiamo la spedizione finale in un unico pacco rinforzato DHL/FedEx per ottimizzare il trasporto. Ogni invio include la documentazione commerciale dettagliata; eventuali dazi o IVA locali dipendono dalla dogana del paese di destinazione.',
    },
  },
];

export const UI_COPY = {
  nav: {
    jackets: { en: 'Jackets', es: 'Camperas', it: 'Giacche' },
    hats: { en: 'Fedoras', es: 'Sombreros', it: 'Cappelli' },
    process: { en: 'Bespoke Process', es: 'El Proceso a Medida', it: 'Metodo su Misura' },
    about: { en: 'About Us', es: 'Nosotros', it: 'Chi Siamo' },
    clients: { en: 'Global Clients', es: 'Clientes Globales', it: 'Clienti nel Mondo' },
    cta: { en: 'Design My Order', es: 'Diseñar mi pedido', it: 'Configura il tuo Ordine' },
  },
  hero: {
    kicker: {
      en: 'Shipping to 40+ Countries · Artisanal Buenos Aires Atelier',
      es: 'Envíos a más de 40 países · Taller artesanal en Buenos Aires',
      it: 'Spedizioni in oltre 40 paesi · Atelier artigianale a Buenos Aires',
    },
    headline: {
      en: 'The leather of adventure, tailored to your exact measure.',
      es: 'El cuero de la aventura, hecho exactamente a tu medida.',
      it: 'La pelle dell’avventura, tagliata esattamente sulle tue misure.',
    },
    subtitle: {
      en: 'Handcrafted bespoke leather jackets and fur-felt fedoras inspired by the golden age of exploration. Every piece begins from an individual pattern verified with our worldwide canvas mock-up before cutting your hide.',
      es: 'Confeccionamos artesanalmente camperas de cuero y sombreros fedora inspirados en la edad dorada de la exploración. Cada pieza parte de un patrón único y se valida con nuestra campera de prueba antes de cortar el cuero definitivo.',
      it: 'Realizziamo artigianalmente giacche in pelle e cappelli fedora ispirati all’età d’oro dell’esplorazione. Ogni capo nasce da un cartamodello unico e viene verificato con la nostra giacca prova prima di tagliare la pelle.',
    },
    primaryCta: {
      en: 'Customize My Jacket',
      es: 'Personalizar mi Campera',
      it: 'Personalizza la mia Giacca',
    },
    secondaryCta: {
      en: 'See How It Works',
      es: 'Ver cómo funciona',
      it: 'Scopri come funziona',
    },
    photoCaption: {
      en: "Expedition '81 jacket in distressed cowhide paired with hand-blocked Sable Fedora.",
      es: "Campera Expedition '81 en cuero vacuno envejecido y Fedora Sable hormado a mano.",
      it: "Giacca Expedition '81 in pelle bovina invecchiata con Fedora Zibellino modellato a mano.",
    },
    metrics: [
      {
        value: { en: '40+', es: '40+', it: '40+' },
        label: {
          en: 'Countries with insured delivery',
          es: 'Países con envíos asegurados',
          it: 'Paesi con spedizioni assicurate',
        },
      },
      {
        value: { en: '100%', es: '100%', it: '100%' },
        label: {
          en: 'Pattern drafted to your frame',
          es: 'Patrón trazado a tu cuerpo',
          it: 'Cartamodello tracciato su di te',
        },
      },
      {
        value: { en: 'Toile', es: 'Toile', it: 'Toile' },
        label: {
          en: 'Pre-cut canvas mock-up fit',
          es: 'Prueba previa a distancia',
          it: 'Prova preliminare a distanza',
        },
      },
      {
        value: { en: 'Lifetime', es: 'De por vida', it: 'A vita' },
        label: {
          en: 'Atelier seam craftsmanship warranty',
          es: 'Garantía en costuras del taller',
          it: 'Garanzia sulle cuciture d’atelier',
        },
      },
    ],
  },
  catalog: {
    eyebrow: {
      en: 'Curated Catalog · Archival Pieces',
      es: 'Catálogo Curado · Piezas de Archivo',
      it: 'Catalogo Curato · Capi d’Archivio',
    },
    title: {
      en: 'Two heritage icons, crafted one by one.',
      es: 'Dos iconos artesanales, hechos uno por uno.',
      it: 'Due icone artigianali, create una per una.',
    },
    subtitle: {
      en: 'No off-the-rack sizing or mass production. Every hide and felt hood is selected individually to build garments meant to outlast decades of travel.',
      es: 'Sin talles estándar ni producción en serie. Seleccionamos cada cuero y fieltro de forma individual para confeccionar piezas pensadas para acompañarte décadas.',
      it: 'Nessuna taglia standard né produzione in serie. Selezioniamo singolarmente ogni pelle e feltro per creare capi pensati per durare decenni.',
    },
    fromLabel: { en: 'From', es: 'Desde', it: 'Da' },
    jacket: {
      category: {
        en: 'Signature Outerwear · Bespoke Cut',
        es: 'Prenda Principal · Corte a Medida',
        it: 'Capospalla Iconico · Taglio su Misura',
      },
      title: {
        en: 'Custom Leather Jackets',
        es: 'Camperas de Cuero Custom',
        it: 'Giacche in Pelle su Misura',
      },
      description: {
        en: 'Classic expedition silhouettes with action-pleat backs, gusseted pockets, and solid brass hardware. Offered in Patagonian lambskin, distressed cowhide, dark seal goatskin, and vintage horsehide.',
        es: 'Cortes clásicos de aventura con espalda de acción, bolsillos fuelle y herrajes de latón. Disponibles en cordero patagónico, vacuno envejecido, cabra dark seal y cuero de caballo vintage, con forros en algodón peinado o satén.',
        it: 'Linee classiche da spedizione con schiena a soffietto, tasche applicate e minuteria in ottone massiccio. Disponibili in agnello patagonico, bovino invecchiato, capra dark seal e cavallo vintage.',
      },
      specs: {
        en: ['Lambskin, cowhide, goat or horsehide', 'Combed cotton & satin linings', 'Includes Worldwide Canvas Mock-Up'],
        es: ['Cordero, vacuno, cabra o caballo', 'Forros de algodón y satén', 'Incluye Campera de Prueba (Toile)'],
        it: ['Agnello, bovino, capra o cavallo', 'Fodere in cotone e raso', 'Include Giacca Prova (Toile)'],
      },
      cta: { en: 'Configure Jacket', es: 'Configurar Campera', it: 'Configura Giacca' },
    },
    fedora: {
      category: {
        en: 'Millinery · Cedar Hand-Blocked',
        es: 'Sombrerería · Moldeado en Cedro',
        it: 'Cappelleria · Modellato su Cedro',
      },
      title: {
        en: 'Felt & Leather Fedora Hats',
        es: 'Sombreros Fedora de Fieltro y Cuero',
        it: 'Cappelli Fedora in Feltro e Pelle',
      },
      description: {
        en: 'Inspired by classic cinema adventure proportions. Steam-blocked by hand to your exact millimeter circumference and oval profile, finished with grosgrain ribbon and vegetable-tanned sweatband.',
        es: 'Inspirados en la silueta del cine clásico de exploración. Hormados a vapor y moldeados a mano según el contorno exacto y forma oval de tu cabeza, con cinta grosgrain tejida y tafilete de cuero curtido vegetal.',
        it: 'Ispirati alle proporzioni del cinema classico d’avventura. Modellati a vapore a mano sulla circonferenza millimetrica e forma ovale della tua testa, con nastro in gros-grain e fascia in pelle al vegetale.',
      },
      specs: {
        en: ['Rabbit felt, pure beaver, or leather', 'Millimeter-exact head calibration', 'Hand-creased crown & brim profile'],
        es: ['Fieltro de conejo, castor o cuero', 'Medida exacta al milímetro', 'Pellizco y ala perfilados a mano'],
        it: ['Feltro di coniglio, castoro o pelle', 'Misura millimetrica esatta', 'Corona e tesa rifinite a mano'],
      },
      cta: { en: 'Configure Fedora', es: 'Configurar Sombrero', it: 'Configura Fedora' },
    },
  },
  process: {
    eyebrow: {
      en: 'The Exclusive Steele & Jones Method',
      es: 'El Método Exclusivo Steele & Jones',
      it: 'Il Metodo Esclusivo Steele & Jones',
    },
    title: {
      en: 'The Mock-Up Jacket: zero guesswork from anywhere in the world.',
      es: 'La Campera de Prueba: cero riesgo al comprar a distancia.',
      it: 'La Giacca Prova: zero rischi nell’acquisto a distanza.',
    },
    subtitle: {
      en: 'Commissioning bespoke leather across borders should never feel like a gamble. Before we cut your chosen hide, we ship a full cotton-canvas toile to your home so we refine every seam together.',
      es: 'Encargar una prenda de cuero a medida desde otro país no debería ser una apuesta. Antes de cortar tu cuero definitivo, te enviamos una versión en tela con tus medidas para ajustar juntos cada milímetro en vivo.',
      it: 'Ordinare un capo in pelle su misura dall’estero non deve essere una scommessa. Prima di tagliare la pelle definitiva, ti spediamo una versione in tela con le tue misure per rifinire insieme ogni millimetro.',
    },
    photoCaption: {
      en: 'Raw cotton canvas toile chalk-marked for shoulder slope and armhole calibration.',
      es: 'Toile en lona de algodón crudo marcada a tiza para calibración de hombro y sisa.',
      it: 'Toile in tela di cotone grezzo segnata a gesso per calibrare spalle e giro manica.',
    },
    stepLabel: { en: 'Step', es: 'Paso', it: 'Fase' },
    ctaNote: {
      en: 'Unsure about taking your initial baseline measurements?',
      es: '¿Tienes dudas sobre cómo tomarte las medidas iniciales?',
      it: 'Hai dubbi su come prendere le misure iniziali?',
    },
    ctaButton: {
      en: 'Simulate My Order with Mock-Up Included',
      es: 'Simular mi pedido con Prueba incluida',
      it: 'Simula il mio ordine con Prova inclusa',
    },
  },
  configurator: {
    eyebrow: {
      en: 'Interactive Atelier · Live Configurator',
      es: 'Taller Interactivo · Simulador en Tiempo Real',
      it: 'Atelier Interattivo · Configuratore Live',
    },
    title: {
      en: 'Configure your piece step by step.',
      es: 'Diseña tu pieza paso a paso.',
      it: 'Progetta il tuo capo passo dopo passo.',
    },
    subtitle: {
      en: 'Combine silhouette, leather or felt, and custom details. Preview your live estimate in USD, EUR, or ARS and bundle a jacket and fedora into a single atelier quote.',
      es: 'Combina silueta, cuero o fieltro y detalles personalizados. Calcula tu presupuesto en USD, EUR o ARS y agrupa campera y sombrero en una sola cotización.',
      it: 'Combina modello, pelle o feltro e dettagli personalizzati. Calcola il preventivo in USD, EUR o ARS e abbina giacca e fedora in un’unica richiesta.',
    },
    stepGarment: {
      en: '1. Select Garment',
      es: '1. Selecciona la prenda',
      it: '1. Seleziona il capo',
    },
    stepSilhouette: {
      en: '2. Cut & Silhouette',
      es: '2. Corte y silueta',
      it: '2. Taglio e modello',
    },
    stepMaterial: {
      en: '3. Hide or Felt Finish',
      es: '3. Cuero o fieltro y acabado',
      it: '3. Pelle o feltro e finitura',
    },
    stepExtras: {
      en: '4. Bespoke Details & Extras',
      es: '4. Detalles y personalización',
      it: '4. Dettagli e personalizzazione',
    },
    jacketTab: {
      en: 'Expedition Jacket',
      es: 'Campera Expedition',
      it: 'Giacca Expedition',
    },
    fedoraTab: {
      en: 'Heritage Fedora',
      es: 'Sombrero Fedora',
      it: 'Cappello Fedora',
    },
    includedLabel: { en: 'Included', es: 'Incluido', it: 'Incluso' },
    monogramLabel: {
      en: 'Your initials (max 3 letters)',
      es: 'Tus iniciales (máx. 3 letras)',
      it: 'Le tue iniziali (max 3 lettere)',
    },
    monogramPlaceholder: { en: 'e.g. H.J.', es: 'Ej. H.J.', it: 'Es. H.J.' },
    previewTitle: {
      en: 'Atelier Specification Sheet',
      es: 'Ficha Técnica de Taller',
      it: 'Scheda Tecnica d’Atelier',
    },
    selectedFinish: {
      en: 'Selected Swatch',
      es: 'Muestra seleccionada',
      it: 'Campione selezionato',
    },
    estimatedTotal: {
      en: 'Estimated Total',
      es: 'Presupuesto estimado',
      it: 'Totale stimato',
    },
    depositLine: {
      en: 'Initial deposit to draft pattern (40%)',
      es: 'Seña inicial para iniciar patrón (40%)',
      it: 'Acconto iniziale per il cartamodello (40%)',
    },
    leadTimeLabel: {
      en: 'Estimated Lead Time',
      es: 'Tiempo estimado',
      it: 'Tempi stimati',
    },
    leadTimeJacket: {
      en: '5 – 6 weeks (includes Toile fitting)',
      es: '5 – 6 semanas (incluye prueba Toile)',
      it: '5 – 6 settimane (include prova Toile)',
    },
    leadTimeFedora: {
      en: '2 – 3 weeks (hand-blocked)',
      es: '2 – 3 semanas (hormado manual)',
      it: '2 – 3 settimane (modellatura a mano)',
    },
    submitCta: {
      en: 'Request Quote & Consultation',
      es: 'Solicitar presupuesto y asesoría',
      it: 'Richiedi preventivo e consulenza',
    },
    submitBundleCta: {
      en: 'Request Quote for Order',
      es: 'Cotizar pedido completo',
      it: 'Richiedi preventivo ordine',
    },
    addToBundleCta: {
      en: 'Add to Order Bundle',
      es: 'Agregar al pedido combinado',
      it: 'Aggiungi all’ordine combinato',
    },
    addedToBundleCta: {
      en: 'Added to Order',
      es: 'Agregado al pedido',
      it: 'Aggiunto all’ordine',
    },
    bundleTitle: {
      en: 'Commission Order List',
      es: 'Resumen de pedido combinado',
      it: 'Riepilogo ordine combinato',
    },
    bundleHint: {
      en: 'Bundle jacket + fedora for one consolidated insured courier shipment.',
      es: 'Agrupa campera y sombrero para un único envío asegurado.',
      it: 'Abbina giacca e fedora in un’unica spedizione assicurata.',
    },
    alsoAddFedora: {
      en: 'Configure a matching Fedora →',
      es: 'Configurar también un Fedora →',
      it: 'Configura anche un Fedora →',
    },
    alsoAddJacket: {
      en: 'Configure a matching Jacket →',
      es: 'Configurar también una Campera →',
      it: 'Configura anche una Giacca →',
    },
    compareMaterialsCta: {
      en: 'Compare materials & weights',
      es: 'Comparar materiales y espesores',
      it: 'Confronta materiali e spessori',
    },
    shareLinkCta: {
      en: 'Share Link',
      es: 'Copiar enlace',
      it: 'Copia link',
    },
    shareLinkCopied: {
      en: 'Link copied',
      es: 'Enlace copiado',
      it: 'Link copiato',
    },
    stickyQuoteBtn: {
      en: 'Request Quote',
      es: 'Cotizar',
      it: 'Preventivo',
    },
    resetCta: { en: 'Reset', es: 'Restablecer', it: 'Ripristina' },
  },
  comparator: {
    titleJacket: {
      en: 'Compare Leather Hides Side by Side',
      es: 'Comparativa rápida de cueros',
      it: 'Confronto rapido delle pelli',
    },
    titleFedora: {
      en: 'Compare Hat Felts & Leather',
      es: 'Comparativa de fieltros y cuero',
      it: 'Confronto feltri e pelle per fedora',
    },
    subtitle: {
      en: 'Evaluate weight, initial feel, rain performance, and aging character before selecting your material.',
      es: 'Compara espesor, flexibilidad inicial, resistencia al agua y evolución de pátina antes de elegir.',
      it: 'Valuta peso, morbidezza iniziale, tenuta alla pioggia e patina nel tempo prima di scegliere.',
    },
    colMaterial: { en: 'Material', es: 'Material', it: 'Materiale' },
    colWeight: { en: 'Weight / Gauge', es: 'Espesor / Peso', it: 'Spessore / Peso' },
    colFeel: { en: 'Initial Feel', es: 'Tacto inicial', it: 'Sensazione iniziale' },
    colWeather: { en: 'Weather Shield', es: 'Clima y lluvia', it: 'Pioggia e vento' },
    colSeason: { en: 'Best For', es: 'Uso ideal', it: 'Uso ideale' },
    selectBtn: { en: 'Select', es: 'Elegir', it: 'Seleziona' },
    selectedBtn: { en: 'Selected', es: 'Elegido', it: 'Selezionato' },
  },
  about: {
    eyebrow: {
      en: 'Our Story · Since 2008',
      es: 'Nuestra Historia · Desde 2008',
      it: 'La Nostra Storia · Dal 2008',
    },
    title: {
      en: 'Welcome to Steele & Jones!',
      es: '¡Bienvenidos a Steele & Jones!',
      it: 'Benvenuti in Steele & Jones!',
    },
    provenance: {
      en: 'Roberto & Diego · Rosario & Buenos Aires · Since 2008',
      es: 'Roberto y Diego · Rosario & Buenos Aires · Desde 2008',
      it: 'Roberto e Diego · Rosario & Buenos Aires · Dal 2008',
    },
    paragraphs: [
      {
        en: 'We are Roberto and Diego, friends and fans of Dr. Jones, who in 2008 started this as a hobby, just for fun and now, after some years, we’ve perfected our craft and it has become a new endeavor.',
        es: 'Somos Roberto y Diego, amigos y fanáticos del Dr. Jones, que en 2008 comenzamos esto como un hobby, solo por diversión y hoy, tras varios años perfeccionando nuestro oficio, se ha convertido en un verdadero emprendimiento.',
        it: 'Siamo Roberto e Diego, amici e appassionati del Dr. Jones: nel 2008 abbiamo iniziato tutto questo per hobby, solo per divertimento, e oggi, dopo anni passati a perfezionare il nostro mestiere, è diventato un vero progetto.',
      },
      {
        en: 'Our goal is to offer the best possible products at the most reasonable price, that should be both high quality and also long lasting pieces of gear.',
        es: 'Nuestro objetivo es ofrecer los mejores productos posibles al precio más razonable, logrando piezas de equipo de altísima calidad pensadas para durar toda la vida.',
        it: 'Il nostro obiettivo è offrire i migliori prodotti possibili al prezzo più ragionevole, creando attrezzatura di altissima qualità pensata per durare nel tempo.',
      },
    ],
    adventureLead: {
      en: 'Live the adventure of your life with',
      es: '¡Viví la aventura de tu vida con equipo',
      it: 'Vivi l’avventura della tua vita con l’equipaggiamento',
    },
    adventureTrail: {
      en: 'gear!',
      es: '!',
      it: '!',
    },
    signature: {
      en: 'Made by fans, for the fans.',
      es: 'Hecho por fans, para fans.',
      it: 'Fatto da appassionati, per appassionati.',
    },
    photoCaption: {
      en: 'Roberto & Diego · Founders of Steele & Jones · Since 2008.',
      es: 'Roberto y Diego · Fundadores de Steele & Jones · Desde 2008.',
      it: 'Roberto e Diego · Fondatori di Steele & Jones · Dal 2008.',
    },
    cta: {
      en: 'Configure My Bespoke Order',
      es: 'Diseñar mi pedido a medida',
      it: 'Configura il mio ordine su misura',
    },
  },
  global: {
    eyebrow: {
      en: 'Social Proof & Global Reach',
      es: 'Prueba Social y Alcance Internacional',
      it: 'Testimonianze e Portata Internazionale',
    },
    title: {
      en: 'From Buenos Aires to collectors across five continents.',
      es: 'De Buenos Aires a coleccionistas en los cinco continentes.',
      it: 'Da Buenos Aires ai collezionisti nei cinque continenti.',
    },
    subtitle: {
      en: 'Over a decade perfecting insured door-to-door logistics and remote toile fittings for clients across the US, Europe, Japan, Australia, and Latin America.',
      es: 'Más de una década perfeccionando envíos puerta a puerta y ajustes remotos para clientes en Estados Unidos, Europa, Japón, Australia y Latinoamérica.',
      it: 'Oltre un decennio a perfezionare spedizioni porta a porta assicurate e prove a distanza per clienti in Stati Uniti, Europa, Giappone, Australia e America Latina.',
    },
    mapHint: {
      en: 'Select a region to inspect transit times and favorite builds',
      es: 'Selecciona una región para ver tiempos de tránsito y modelos favoritos',
      it: 'Seleziona una regione per vedere i tempi di transito e i modelli più richiesti',
    },
    ordersLabel: {
      en: 'Garments delivered',
      es: 'Prendas enviadas',
      it: 'Capi spediti',
    },
    transitLabel: {
      en: 'Courier transit',
      es: 'Tránsito courier',
      it: 'Transito corriere',
    },
    popularLabel: {
      en: 'Most requested build',
      es: 'Configuración más pedida',
      it: 'Configurazione più richiesta',
    },
    stats: [
      {
        value: { en: '42', es: '42', it: '42' },
        label: {
          en: 'Countries reached',
          es: 'Países alcanzados',
          it: 'Paesi raggiunti',
        },
      },
      {
        value: { en: '1,840+', es: '1.840+', it: '1.840+' },
        label: {
          en: 'Bespoke garments crafted',
          es: 'Prendas a medida',
          it: 'Capi su misura realizzati',
        },
      },
      {
        value: { en: '98.7%', es: '98,7%', it: '98,7%' },
        label: {
          en: 'First-delivery exact fit rate',
          es: 'Calce exacto en primera entrega',
          it: 'Precisione alla prima consegna',
        },
      },
      {
        value: { en: '4–7 days', es: '4–7 días', it: '4–7 giorni' },
        label: {
          en: 'Insured DHL / FedEx transit',
          es: 'Envío DHL / FedEx asegurado',
          it: 'Spedizione DHL / FedEx assicurata',
        },
      },
    ],
  },
  modal: {
    title: {
      en: 'Your configuration is ready for the atelier',
      es: 'Tu configuración lista para el taller',
      it: 'La tua configurazione è pronta per l’atelier',
    },
    subtitle: {
      en: 'Review your custom build details. Send this specification via WhatsApp, email, or submit your consultation directly below.',
      es: 'Revisa los detalles de tu pieza. Puedes enviarnos esta ficha por WhatsApp, correo electrónico o registrar tu consulta aquí para recibir asesoría personalizada.',
      it: 'Controlla i dettagli del tuo capo. Invia questa scheda via WhatsApp, email oppure registra qui la tua richiesta per una consulenza diretta.',
    },
    nameLabel: { en: 'Your name', es: 'Tu nombre', it: 'Il tuo nome' },
    namePlaceholder: { en: 'Full name', es: 'Nombre y apellido', it: 'Nome e cognome' },
    countryLabel: {
      en: 'Delivery country & city',
      es: 'País y ciudad de entrega',
      it: 'Paese e città di consegna',
    },
    countryPlaceholder: {
      en: 'e.g. Austin, USA / London, UK',
      es: 'Ej. Madrid, España / Austin, USA',
      it: 'Es. Milano, Italia / Zurigo, Svizzera',
    },
    notesLabel: {
      en: 'Approximate size or notes (optional)',
      es: 'Medidas aproximadas o notas (opcional)',
      it: 'Misure indicative o note (opzionale)',
    },
    notesPlaceholder: {
      en: 'e.g. Height 5\'11", weight 172 lbs, or head circumference 58 cm...',
      es: 'Ej. Altura 1,80 m, peso 78 kg o contorno de cabeza 58 cm...',
      it: 'Es. Altezza 1,80 m, peso 78 kg o circonferenza testa 58 cm...',
    },
    whatsappBtn: {
      en: 'Send via WhatsApp',
      es: 'Enviar por WhatsApp',
      it: 'Invia via WhatsApp',
    },
    emailBtn: {
      en: 'Send via Email',
      es: 'Enviar por Email',
      it: 'Invia via Email',
    },
    copyBtn: {
      en: 'Copy Spec Sheet',
      es: 'Copiar ficha técnica',
      it: 'Copia scheda tecnica',
    },
    copiedBtn: {
      en: 'Copied to Clipboard',
      es: 'Ficha copiada',
      it: 'Scheda copiata',
    },
    confirmBtn: {
      en: 'Save Dossier & Prepare Dispatch',
      es: 'Guardar ficha y preparar envío',
      it: 'Salva scheda e prepara invio',
    },
    confirmedTitle: {
      en: 'Specification Dossier Ready',
      es: 'Ficha de pedido lista para enviar',
      it: 'Scheda ordine pronta per l’invio',
    },
    confirmedBody: {
      en: 'Your reference code and baseline measurements are saved locally in this browser. Send your dossier via WhatsApp or Email below to start your consultation with Roberto & Diego.',
      es: 'Tu código de referencia y medidas quedaron guardados en este navegador. Enviá la ficha por WhatsApp o Email abajo para iniciar la asesoría directa con Roberto y Diego.',
      it: 'Il codice di riferimento e le misure sono salvati in questo browser. Invia la scheda qui sotto via WhatsApp o Email per avviare la consulenza con Roberto e Diego.',
    },
    referenceLabel: {
      en: 'Reference Code',
      es: 'Código de referencia',
      it: 'Codice di riferimento',
    },
    measurementsTitle: {
      en: 'Guided Baseline Measurements (optional)',
      es: 'Medidas base guiadas (opcional)',
      it: 'Misure base guidate (opzionale)',
    },
    measurementsHint: {
      en: 'Saves back-and-forth before drafting your canvas toile or cedar block.',
      es: 'Ahorra intercambios previos al trazar tu molde o elegir horma.',
      it: 'Velocizza la preparazione del cartamodello o della forma in cedro.',
    },
    heightLabel: { en: 'Height', es: 'Estatura', it: 'Altezza' },
    weightLabel: { en: 'Weight', es: 'Peso', it: 'Peso' },
    chestLabel: { en: 'Chest', es: 'Pecho', it: 'Torace' },
    shouldersLabel: { en: 'Shoulders', es: 'Hombros', it: 'Spalle' },
    sleeveLabel: { en: 'Sleeve', es: 'Manga', it: 'Manica' },
    headCircLabel: {
      en: 'Head circumference',
      es: 'Contorno de cabeza',
      it: 'Circonferenza testa',
    },
    hatFitLabel: {
      en: 'Head oval profile',
      es: 'Forma ovalada',
      it: 'Forma ovale',
    },
    hatFitOptions: {
      regular: { en: 'Regular Oval', es: 'Óvalo estándar', it: 'Ovale regolare' },
      long: { en: 'Long Oval', es: 'Óvalo alargado', it: 'Ovale allungato' },
      round: { en: 'Round Oval', es: 'Óvalo redondeado', it: 'Ovale rotondo' },
    },
    closeBtn: { en: 'Close', es: 'Cerrar', it: 'Chiudi' },
  },
  footer: {
    faqEyebrow: {
      en: 'Frequently Asked Questions',
      es: 'Preguntas Frecuentes',
      it: 'Domande Frequenti',
    },
    faqTitle: {
      en: 'Practical details before commissioning.',
      es: 'Detalles prácticos antes de encargar.',
      it: 'Dettagli pratici prima di ordinare.',
    },
    atelierNote: {
      en: 'Bespoke leather outerwear and millinery workshop in Buenos Aires, Argentina. Artisanal tailoring crafted for travelers and collectors worldwide.',
      es: 'Taller de marroquinería y sombrerería a medida en Buenos Aires, Argentina. Referencia de tradición artesanal para aventureros y coleccionistas en todo el mundo.',
      it: 'Laboratorio di pelletteria e cappelleria su misura a Buenos Aires, Argentina. Sartoria artigianale dedicata a viaggiatori e collezionisti di tutto il mondo.',
    },
    navTitle: { en: 'Navigation', es: 'Navegación', it: 'Navigazione' },
    contactTitle: {
      en: 'Direct Contact',
      es: 'Contacto Directo',
      it: 'Contatto Diretto',
    },
    shippingNote: {
      en: 'Insured worldwide shipping via DHL Express & FedEx Priority',
      es: 'Envíos asegurados vía DHL Express & FedEx Priority',
      it: 'Spedizioni assicurate in tutto il mondo via DHL Express & FedEx Priority',
    },
    copyright: {
      en: '© 2026 Steele & Jones Atelier · Buenos Aires, Argentina. All rights reserved.',
      es: '© 2026 Steele & Jones Atelier · Buenos Aires, Argentina. Todos los derechos reservados.',
      it: '© 2026 Steele & Jones Atelier · Buenos Aires, Argentina. Tutti i diritti riservati.',
    },
  },
};
