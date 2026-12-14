# Steele & Jones — Bespoke Leather Jackets & Hand-Blocked Fedoras

> Artisanal outerwear & millinery storefront built for **Steele & Jones Atelier** (Rosario & Buenos Aires, Argentina · *Since 2008*), featuring a worldwide **Canvas Mock-Up (Toile)** bespoke fitting workflow and insured delivery to 40+ countries.

**[English Documentation](#english)** · **[Documentación en Español](#espanol)** · **[Owner Maintenance Guide](#owner-maintenance-guide)** · **[Deploy on Vercel](#deploy-on-vercel)**

---

<a id="english"></a>

## English Documentation

### Overview & Key Capabilities

- **Trilingual Storefront (`EN` / `ES` / `IT`)**: Defaults to **English**, with instant switching to **Spanish** and **Italian** across every section, configurator control, schematic blueprint, map pin, FAQ, and quote dossier.
- **Multi-Currency Pricing (`USD` / `EUR` / `ARS`)**: Live tabular pricing across catalog cards, configurator estimates, 40% deposit calculations, and combined order bundles.
- **Interactive Bespoke Configurator**:
  - Switch between **Expedition Jackets** and **Heritage Fedoras**, choose silhouettes, hides/felts with tactile color swatches, interior linings, antique brass hardware, and debossed/gold-leaf monograms.
  - **Combined Order Bundle**: Add both a jacket and a fedora into a single consolidated quote for unified DHL/FedEx shipping.
  - **Material Comparator Modal**: Side-by-side comparison of hide gauge/weight, initial feel, rain performance, patina evolution, and seasonal suitability.
  - **Shareable Configuration Links & Mobile Sticky Bar**: Encode exact configurations into URL query parameters (`?g=...&c=...&m=...`) and display a compact bottom summary bar on mobile while browsing the configurator.
- **Guided Measurements & Direct Dispatch**:
  - Optional structured baseline measurements inside the Quote Modal with a **`cm` / `in`** unit toggle (covering Height, Weight, Chest, Shoulders, Sleeve for jackets; Head Circumference and Oval Profile for fedoras).
  - Drafts, bundle items, theme, currency, and generated reference codes (`SJ-YYYY-XXXX`) persist locally in `localStorage` and compile into ready-to-send **WhatsApp**, **Email**, and clipboard specification dossiers.
- **Craftsmanship & Brand Story**:
  - Interactive 4-step **Canvas Mock-Up (Toile)** timeline paired with a scaled 1:1 flat sewing pattern schematic (`ToilePatternBlueprint`).
  - **About Us** section introducing founders **Roberto & Diego** (*Since 2008*) with studio photography and official social links.
  - Interactive **Worldwide Shipping Map** covering North America, Europe, Japan & Asia, Australia & Oceania, and Latin America.
- **Dual Theme (`Light` / `Dark`) & Lightweight SEO**:
  - Warm travertine light palette and espresso charcoal dark palette persisted via `localStorage`.
  - Lazy-loaded modal chunks (`React.lazy`), eager hero LCP priority with `loading="lazy"` on below-the-fold images, OpenGraph/Twitter tags, Schema.org JSON-LD (`Organization`, `Product`, `FAQPage`), `robots.txt`, and `sitemap.xml`.

### Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`, `@custom-variant dark`) |
| **Icons** | `lucide-react` |
| **Typography** | `Playfair Display`, `Plus Jakarta Sans`, `Josefin Sans` (Google Fonts) |
| **Persistence** | Client-side `localStorage` + URL query serialization (no external database required) |

### Project Structure

```text
├── index.html                        # Entry HTML, SEO meta tags & Schema.org JSON-LD
├── package.json                      # Dependencies & npm scripts
├── vite.config.ts                    # Vite + Tailwind v4 configuration & static asset copy
├── public/
│   ├── robots.txt                    # Search crawler directives
│   └── sitemap.xml                   # Canonical sitemap
└── src/
    ├── App.tsx                       # Root state (language, currency, theme, bundle, lazy modal)
    ├── index.css                     # Tailwind CSS v4 entry & dark mode variant
    ├── data/
    │   └── content.ts                # Prices, exchange rates, products, FAQs & EN/ES/IT copy
    ├── utils/
    │   └── configurator.ts           # Pricing math, URL query encoding & measurement types
    ├── assets/images/                # Local studio product, texture & portrait assets
    └── components/
        ├── Navbar.tsx                # Single-row responsive header (currency, lang, theme, CTA)
        ├── HeroSection.tsx           # Above-the-fold showcase with eager LCP image
        ├── CatalogSection.tsx        # Jackets & Fedoras overview cards
        ├── MockupProcessSection.tsx  # 4-step Toile fitting timeline & preview switcher
        ├── ToilePatternBlueprint.tsx # Interactive SVG flat pattern schematic
        ├── InteractiveConfigurator.tsx # Configurator, bundle summary & mobile sticky bar
        ├── MaterialComparisonModal.tsx # Lazy-loaded leather/felt comparison table
        ├── AboutSection.tsx          # Founders story (Roberto & Diego) & social links
        ├── GlobalProofSection.tsx    # Interactive shipping map & client testimonials
        ├── FooterSection.tsx         # 5-item FAQ accordion, contact links & bottom controls
        ├── QuoteModal.tsx            # Lazy-loaded quote modal with cm/in measurements
        ├── BrandLogo.tsx             # Custom geometric wordmark & crest emblem
        └── ResilientImage.tsx        # Lazy/eager image wrapper with styled fallback
```

### Prerequisites & Local Setup

- **Node.js** `20.19+` or `22.12+` (or **Bun**)
- **npm** `10+`

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# 2. Install dependencies
npm install

# 3. Start the local development server (runs on http://localhost:3000)
npm run dev
```

#### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite development server on port `3000` |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Builds optimized production bundle into `dist/` |
| `npm run preview` | Serves the `dist/` production build locally |

<a id="owner-maintenance-guide"></a>

### Owner Maintenance Guide (Prices, Exchange Rates & Contact)

No database or CMS is required to update storefront numbers or contact links:

| What to Update | Where to Edit | Current Value / Notes |
| :--- | :--- | :--- |
| **Base USD Prices** | `src/data/content.ts` (`BASE_PRICES_USD`) | `jacket: 540`, `fedora: 260` |
| **Currency Rates** | `src/data/content.ts` (`EUR_EXCHANGE_RATE`, `ARS_EXCHANGE_RATE`) | `EUR: 0.92` (rounded to nearest €5), `ARS: 1180` (rounded to nearest $1,000) |
| **Material / Extra Upgrades** | `src/data/content.ts` (`MATERIALS`, `EXTRAS`) | Adjust `priceDeltaUsd` or `priceUsd` per item |
| **WhatsApp Number** | `src/components/QuoteModal.tsx` & `src/components/FooterSection.tsx` | Update `https://wa.me/5491155550192` and display label `+54 9 11 5555-0192` |
| **Atelier Email** | `src/components/QuoteModal.tsx`, `src/components/FooterSection.tsx` & `index.html` | Update `atelier@steele-jones.com.ar` |
| **Instagram & Facebook** | `src/data/content.ts` (`SOCIAL_LINKS`) | `@steele.and.jones` and `/SteeleandJones` |
| **Domain / Sitemap URL** | `index.html`, `public/robots.txt`, `public/sitemap.xml` | Update `https://steele-jones.com.ar/` if deploying under a different domain |

<a id="deploy-on-vercel"></a>

### Deploying to Vercel

This project builds cleanly as a static Vite SPA—no environment variables or server runtime are required for storefront operation.

1. Push the repository to GitHub.
2. In **Vercel**, click **Add New → Project** and import your GitHub repository.
3. Confirm the **Vite** build settings:
   - **Framework Preset**: `Vite`
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

> **Note on Dependencies**: `package.json` aligns `"esbuild": "^0.28.0"` with `vite` (`^8.3.0`) and `tsx` so `npm install` resolves cleanly on Vercel without peer dependency flags.

### License & Rights

© 2026 **Steele & Jones Atelier** (Buenos Aires, Argentina). **All rights reserved.**  
All source code, brand typography, custom photography, product specifications, and editorial copy in this repository are proprietary commercial assets of Steele & Jones and may not be redistributed, resold, or used for unrelated projects without explicit written permission.

---

<a id="espanol"></a>

## Documentación en Español

### Descripción General y Funcionalidades

- **Sitio Trilingüe (`EN` / `ES` / `IT`)**: Inicia por defecto en **inglés**, con cambio instantáneo a **español** e **italiano** en todas las secciones, el configurador interactivo, el plano del molde, el mapa global, las preguntas frecuentes y la ficha de cotización.
- **Precios Multi-Moneda (`USD` / `EUR` / `ARS`)**: Conversión en tiempo real en catálogo, configurador, cálculo de seña inicial del 40 % y pedidos combinados.
- **Configurador Interactivo a Medida**:
  - Permite alternar entre **Camperas Expedition** y **Sombreros Fedora**, elegir silueta, cuero o fieltro con muestras táctiles de color, forro interior, herrajes de latón envejecido e iniciales grabadas.
  - **Pedido Combinado (Campera + Fedora)**: Posibilidad de agrupar varias piezas en un mismo pedido para recibir una cotización unificada y consolidar el envío internacional.
  - **Comparador de Materiales**: Modal comparativo con espesor/peso, tacto inicial, resistencia a la lluvia, evolución de la pátina y uso recomendado por estación.
  - **Enlace Compartible y Barra Móvil Fija**: Generación de enlace con la configuración exacta (`?g=...&c=...&m=...`) y barra inferior fija compacta en celulares al recorrer el configurador.
- **Toma de Medidas Guiada y Envío Directo**:
  - Bloque estructurado opcional dentro del modal con selector de unidad **`cm` / `in`** (estatura, peso, pecho, hombros y manga para camperas; contorno craneal y forma ovalada para sombreros).
  - Los borradores, el carrito de pedido, tema, moneda y código de referencia (`SJ-YYYY-XXXX`) se guardan localmente en `localStorage` y generan la ficha lista para enviar por **WhatsApp**, **Email** o copiar al portapapeles.
- **Proceso Artesanal e Historia**:
  - Línea de tiempo interactiva de 4 pasos del método exclusivo de **Campera de Prueba (Toile)** acompañada por un plano técnico 1:1 (`ToilePatternBlueprint`).
  - Sección **Nosotros** con la historia de **Roberto y Diego** (*Desde 2008*), foto de estudio retocada y enlaces oficiales a redes sociales.
  - **Mapa Interactivo de Envíos Globales** (Norteamérica, Europa, Japón y Asia, Australia y Oceanía, y Latinoamérica).
- **Modo Claro / Oscuro y SEO Ligero**:
  - Paleta clara en piedra travertino y modo oscuro en tono carbón espresso.
  - Carga diferida (`React.lazy`) para modales, prioridad `eager` en la imagen principal del hero y `loading="lazy"` en el resto, etiquetas OpenGraph/Twitter, Schema.org JSON-LD (`Organization`, `Product`, `FAQPage`), `robots.txt` y `sitemap.xml`.

### Stack Tecnológico

| Capa | Tecnología |
| :--- | :--- |
| **Framework** | React 19 + TypeScript |
| **Empaquetador** | Vite 8 |
| **Estilos** | Tailwind CSS v4 (`@tailwindcss/vite`, `@custom-variant dark`) |
| **Iconografía** | `lucide-react` |
| **Tipografías** | `Playfair Display`, `Plus Jakarta Sans`, `Josefin Sans` (Google Fonts) |
| **Persistencia** | `localStorage` en el navegador + parámetros en URL (sin base de datos externa) |

### Requisitos e Instalación Local

- **Node.js** `20.19+` o `22.12+` (o **Bun**)
- **npm** `10+`

```bash
# 1. Clonar el repositorio
git clone https://github.com/<tu-usuario>/<tu-repositorio>.git
cd <tu-repositorio>

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo (http://localhost:3000)
npm run dev
```

#### Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el entorno de desarrollo con Vite en el puerto `3000` |
| `npm run lint` | Verifica tipos de TypeScript (`tsc --noEmit`) |
| `npm run build` | Genera el build optimizado de producción en `dist/` |
| `npm run preview` | Previsualiza localmente la carpeta compilada `dist/` |

### Guía Práctica para Editar Precios, Monedas y Contacto

No hace falta base de datos ni panel externo para actualizar valores comerciales o datos del taller:

| Dato a modificar | Archivo | Valor actual / Notas |
| :--- | :--- | :--- |
| **Precios base en USD** | `src/data/content.ts` (`BASE_PRICES_USD`) | `jacket: 540`, `fedora: 260` |
| **Cotización EUR y ARS** | `src/data/content.ts` (`EUR_EXCHANGE_RATE`, `ARS_EXCHANGE_RATE`) | `EUR: 0.92` (redondeo a €5), `ARS: 1180` (redondeo a $1.000) |
| **Adicionales de cuero y extras** | `src/data/content.ts` (`MATERIALS`, `EXTRAS`) | Modificar `priceDeltaUsd` o `priceUsd` en cada opción |
| **Número de WhatsApp** | `src/components/QuoteModal.tsx` y `src/components/FooterSection.tsx` | Actualizar `https://wa.me/5491155550192` y el texto `+54 9 11 5555-0192` |
| **Correo del taller** | `src/components/QuoteModal.tsx`, `src/components/FooterSection.tsx` e `index.html` | Actualizar `atelier@steele-jones.com.ar` |
| **Instagram y Facebook** | `src/data/content.ts` (`SOCIAL_LINKS`) | `@steele.and.jones` y `/SteeleandJones` |
| **Dominio / Sitemap** | `index.html`, `public/robots.txt` y `public/sitemap.xml` | Actualizar `https://steele-jones.com.ar/` si se publica bajo otro dominio |

### Despliegue en Vercel

La landing funciona como aplicación estática de Vite, sin variables de entorno obligatorias ni servidor backend requerido.

1. Subí el repositorio a GitHub.
2. En **Vercel**, seleccioná **Add New → Project** e importá el repositorio.
3. Verificá que la configuración coincida con el preset de **Vite**:
   - **Framework Preset**: `Vite`
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Hacé clic en **Deploy**.

> **Nota sobre dependencias**: `package.json` alinea `"esbuild": "^0.28.0"` con `vite` (`^8.3.0`) y `tsx`, garantizando que `npm install` resuelva sin errores de dependencias en Vercel.

### Licencia y Derechos

© 2026 **Steele & Jones Atelier** (Buenos Aires, Argentina). **Todos los derechos reservados.**  
El código fuente, identidad visual, fotografías de estudio, especificaciones de producto y textos incluidos en este repositorio pertenecen a Steele & Jones para su uso comercial privado y no pueden redistribuirse ni utilizarse en proyectos de terceros sin autorización expresa.
