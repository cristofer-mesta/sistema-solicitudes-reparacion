# Taller de Reparaciones — plantilla de catálogo y cotizador por WhatsApp

Sitio web de una sola página para negocios de servicios que quieren mostrar su catálogo, sus paquetes y armar una cotización que se envía a WhatsApp con el mensaje ya escrito.

La versión publicada es la **demo** de un taller de reparaciones en La Laguna (Lerdo, Gómez Palacio y Torreón): **<https://cris-taller.vercel.app>** (proyecto de Vercel `cris-taller`). Todo su contenido (nombre, textos, catálogo, precios y colores) es de ejemplo y se puede cambiar sin tocar los componentes para adaptarla a otro negocio.

> **¿Vas a usarla para tu negocio?** Sigue la [guía de personalización](#guía-de-personalización) y revisa el [checklist antes de publicar](#checklist-antes-de-publicar).

---

## Qué incluye

- **Portada** con título, subtítulo, llamadas a la acción, tarjeta tipo orden de servicio y tres puntos destacados.
- **Catálogo de servicios** con pestañas por categoría (en la demo: Hardware, Software y Consolas). Cada tarjeta muestra nombre, descripción, precio «desde», tiempo estimado y si lleva piezas aparte. Al abrir una tarjeta se ve el detalle con **qué incluye** y **qué no incluye** y un botón para cotizarlo.
- **Paquetes** que agrupan servicios existentes (en la demo: Mantenimiento completo, Revive tu PC, Lista para la escuela y PC gamer), cada uno con su botón de cotizar.
- **Cotizador**: eliges tipo de equipo y un servicio o paquete; muestra el rango de precio estimado, el tiempo, avisos de piezas o licencias y un botón de WhatsApp con el resumen ya escrito.
- **Cómo funciona** en tres pasos, **preguntas frecuentes** y **pie de página** con zona de atención.
- **Navegación inferior en móvil**, encabezado con navegación y CTA.
- **Accesibilidad**: contraste WCAG AA, foco visible, navegación por teclado en pestañas y diálogo nativo.
- **Sitio estático**: sin login, base de datos ni variables de entorno. Solo necesita conexión a internet en la compilación (Google Fonts) y para abrir WhatsApp.

### Qué NO incluye

Panel de administración, base de datos, seguimiento de reparaciones, inventario ni pagos en línea. Las [próximas versiones](#próximas-versiones-planeadas) al final del documento.

---

## Guía de personalización

Todo lo que cambia de un negocio a otro vive en cinco lugares. No hace falta tocar los componentes.

| Quiero cambiar… | Archivo |
| --- | --- |
| Nombre, logo de texto, zona, WhatsApp, moneda, colores del favicon | `src/config/business.ts` |
| Textos de portada, secciones, pasos, FAQ, pie, metadatos y mensaje de WhatsApp | `src/config/content.ts` |
| Servicios, categorías, equipos, paquetes y precios | `src/data/services.ts` |
| Paleta de colores, sombras y estilos base | `src/app/globals.css` |
| Fuentes | `src/app/layout.tsx` y `@theme inline` en `src/app/globals.css` |

### 1. Identidad del negocio — `src/config/business.ts`

| Campo | Qué hace |
| --- | --- |
| `name` | Nombre visible en el logo, pie de página, metadatos y mensajes de WhatsApp. |
| `isProvisionalName` | Muestra la etiqueta «Nombre provisional» en el pie mientras sea `true`. En la demo está en `false`; ponlo en `true` solo si aún no defines tu nombre final. |
| `logo.markIcon` | Icono del cuadro de marca: `wrench`, `laptop`, `monitor`, `cpu`, `sparkles`, `zap`, `store`, `heart`, `scissors` o `graduation`. |
| `logo.separator` | Caracteres del nombre que se pintan con el color de acento (en la demo `//`). Si el nombre no los contiene, se muestra completo sin resaltar. Usa `""` para no resaltar nada. |
| `zone.name` / `zone.cities` / `zone.country` | Zona de atención: aparece en el hero, el pie, las preguntas frecuentes y los metadatos. |
| `whatsappNumber` | Número que recibe las cotizaciones. **Solo dígitos, con código de país y lada** (México: `52` + 10 dígitos). En la demo es un **placeholder de ejemplo** (`5210000000000`) que no pertenece a nadie: sustitúyelo por tu número real antes de publicar. |
| `locale` | Formato de números y fechas (etiqueta BCP 47: `es-MX`, `es-AR`, `en-US`…). También es el `lang` del documento. |
| `currency` / `currencySymbol` | Código de moneda (`MXN`, `USD`, `EUR`…) y símbolo que se antepone a los montos (`$`, `€`…). |
| `theme.themeColor` | Color de la barra del navegador. Debe coincidir con `--background` en `globals.css`. |
| `theme.faviconBackground` / `theme.faviconForeground` | Colores del favicon automático. Deben coincidir con `--primary` y `--on-primary`. |

El **favicon** se genera solo (`src/app/icon.tsx`) con un monograma sacado del nombre: `Taller de Reparaciones` → `TR` (ignora conectores como «de», «la» o «y»). Si el nombre contiene el separador configurado en `logo.separator`, usa la primera letra y el separador (p. ej. `CRIS//TALLER` → `C//`). Si prefieres tu propio icono, borra `src/app/icon.tsx` y coloca tu imagen como `src/app/icon.svg` o `src/app/icon.png`.

El **logo** es de texto (`src/components/ui/BrandLogo.tsx`). Si quieres usar una imagen propia, guarda tu archivo en `public/` y sustituye el contenido del enlace en `BrandLogo` por un `<Image>` de `next/image` con tu logotipo (recuerda que se usa sobre fondo claro en el encabezado y sobre fondo oscuro en el pie).

### 2. Textos de las secciones — `src/config/content.ts`

Aquí están todos los textos propios del negocio: título de la pestaña, metadatos, portada (destacados y tarjeta), encabezados de cada sección, avisos de precios, pasos de «Cómo funciona», preguntas frecuentes, textos del pie y mensaje de WhatsApp.

Los textos admiten estos **tokens** entre llaves, que se sustituyen solos con los datos de `business.ts` y `services.ts`:

| Token | Se convierte en |
| --- | --- |
| `{business}` | Nombre del negocio. |
| `{zone}` | Nombre de la zona (`La Laguna`). |
| `{cities}` | Ciudades separadas por coma (`Lerdo, Gómez Palacio, Torreón`). |
| `{zoneSummary}` | `La Laguna: Lerdo, Gómez Palacio y Torreón, México`. |
| `{currency}` | Código de moneda (`MXN`). |
| `{packageEquipment}` | Equipos a los que aplican los paquetes, calculado desde `services.ts` (`PC de escritorio y laptop`). |

Detalles útiles:

- `hero.highlights`: acepta los iconos `confirmed`, `location` y `whatsapp`.
- `hero.ticket.rows`: cada fila referencia un equipo (`desktop`, `laptop`, `console`) y un texto breve. Si un equipo no existe en tu catálogo, la fila se sigue mostrando con el primer equipo disponible; lo más limpio es dejar solo las filas que aplican.
- `hero.ticket.featuredServiceId`: id del servicio que aparece en la tarjeta flotante («Precio de ejemplo»). Usa `null` para ocultarla.
- `howItWorks.steps`: acepta los iconos `chat`, `dropoff` y `confirm`. Puedes poner 2, 3 o 4 pasos.
- `faq.items`: agrega, quita o reescribe preguntas libremente.

### 3. Catálogo, paquetes y precios — `src/data/services.ts`

Es la única fuente de verdad del catálogo; las pantallas no tienen precios ni nombres de servicios escritos a mano. Los datos actuales son el **catálogo de ejemplo** de un taller de mantenimiento de PC, laptop y consolas: sustitúyelos por los servicios de tu negocio.

- `categories`: categorías del catálogo (en la demo: Hardware, Software, Consolas). Los ids disponibles son `hardware`, `software` y `consola`; si necesitas otros, edítalos en `src/types/catalog.ts` y en los componentes que los referencian.
- `equipmentTypes`: tipos de equipo (PC de escritorio, Laptop, Consola). Los ids disponibles son `desktop`, `laptop` y `console`.
- `services`: cada servicio incluye:
  - `priceFrom`: precio «desde» que se muestra en la tarjeta.
  - `priceTo`: límite superior del rango estimado que muestra el cotizador.
  - `estimatedTime`: tiempo estimado (texto libre).
  - `partsExtra` y `partsNote`: si lleva piezas o materiales aparte y el aviso correspondiente.
  - `equipment`: equipos compatibles.
  - `includes`, `excludes` y, opcionalmente, `notice` (aviso importante).
  - `icon`: uno de los nombres de `CatalogIconName`; el mapeo a iconos de lucide-react está en `src/components/ui/CatalogIcon.tsx`.
- `packages`: cada paquete tiene rango de precio, tiempo, piezas, inclusiones, exclusiones y `serviceIds` (los servicios del catálogo que lo componen). La compatibilidad de equipo se define con `equipment`.

Los precios son **estimados de ejemplo**. Para cambiar un precio, edita `priceFrom` y `priceTo`; el cotizador, las tarjetas y el mensaje de WhatsApp se actualizan solos. La moneda y el formato se configuran en `business.ts`.

### 4. Colores, fuentes y estilos

**Paleta — `src/app/globals.css`.** Los colores se definen como variables CSS en `:root` y se exponen a Tailwind en `@theme inline` (`bg-surface`, `text-foreground`, `bg-primary`, etc.). Los componentes solo usan esas utilidades semánticas, así que cambiar los tokens actualiza todo el sitio.

| Grupo | Tokens |
| --- | --- |
| Superficies y texto | `--background`, `--surface`, `--surface-soft`, `--foreground`, `--foreground-soft`, `--muted`, `--line`, `--line-strong` |
| Acción principal y acentos | `--primary`, `--primary-hover`, `--on-primary`, `--accent-soft`, `--accent-ink`, `--accent-bright`, `--warn-soft`, `--warn-ink` |
| Superficies oscuras | `--dark`, `--dark-soft`, `--on-dark`, `--on-dark-muted` |
| Utilidades | `--focus`, `--overlay`, `--card-shadow`, `--float-shadow` |

Mantén los contrastes WCAG AA (4.5:1 para texto normal) y sincroniza `businessConfig.theme` en `business.ts` con `--background`, `--primary` y `--on-primary`.

**Fuentes — `src/app/layout.tsx`.** Se cargan Manrope (texto) y JetBrains Mono (detalles monoespaciados) con `next/font/google`. Para cambiarlas, sustituye las importaciones y los nombres de las variables (`--font-manrope`, `--font-jetbrains-mono`) en `layout.tsx` y en `--font-sans` / `--font-mono` dentro de `globals.css`.

**Estilos base**: `globals.css` también define el foco visible, el enlace «Saltar al contenido», el fondo de puntos del hero y la preferencia de movimiento reducido.

### 5. Mensaje de WhatsApp

Los mensajes que se abren en WhatsApp son **placeholders de ejemplo**. La plantilla del mensaje de cotización (saludo, etiquetas «Servicio»/«Paquete» y nota final) está en `siteContent.quote.whatsapp` (`src/config/content.ts`). El mensaje del botón «Preguntar» de las preguntas frecuentes está en `siteContent.faq.whatsapp.message`. La estructura del resumen se arma en `src/lib/whatsapp.ts` y el enlace usa `https://wa.me/<whatsappNumber>`.

---

## Checklist antes de publicar

- [ ] `name` es tu nombre real e `isProvisionalName` está en `false`.
- [ ] `whatsappNumber` tiene tu número real (solo dígitos, con código de país) y probaste enviar una cotización desde el sitio.
- [ ] `zone` y `cities` corresponden a tu zona de atención.
- [ ] `currency`, `currencySymbol` y `locale` son los de tu país.
- [ ] Reemplazaste los servicios, paquetes y precios de ejemplo por los de tu negocio y borraste los que no ofreces.
- [ ] Revisaste las preguntas frecuentes y los avisos de tu catálogo (licencias, garantías, alcances).
- [ ] Sustituiste los textos de demostración de `src/config/content.ts` por los de tu negocio.
- [ ] La paleta conserva contrastes AA y `theme` en `business.ts` coincide con `globals.css`.
- [ ] El logo y el favicon se ven bien en escritorio y en móvil.
- [ ] `npm run lint`, `npm run typecheck` y `npm run build` pasan sin errores.
- [ ] El sitio publicado carga bien y el botón de WhatsApp abre tu chat.

> **Datos de la demo:** `Taller de Reparaciones` es un nombre de ejemplo; la zona es La Laguna (Lerdo, Gómez Palacio y Torreón, México); el número de WhatsApp configurado es un **placeholder de ejemplo** (`5210000000000`); los mensajes de WhatsApp son plantillas de ejemplo; los precios son estimados de ejemplo en MXN; la activación de Windows y Office se hace únicamente con la licencia del cliente y no se venden licencias.

---

## Requisitos y cómo ejecutar el proyecto

- [Node.js](https://nodejs.org/) **20.9 o superior** (probado con Node 26 y npm).
- npm (incluido con Node).

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
npm run dev
```

Abre <http://localhost:3000> en el navegador.

### Scripts disponibles

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente. |
| `npm run build` | Compila la versión de producción. |
| `npm run start` | Sirve la versión compilada (ejecuta `build` antes). |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run typecheck` | Revisa los tipos con TypeScript. |

> La primera compilación descarga las fuentes Manrope y JetBrains Mono desde Google Fonts mediante `next/font`, así que necesita conexión a internet.

---

## Despliegue en Vercel

La demo publicada está en **<https://cris-taller.vercel.app>** (proyecto de Vercel `cris-taller`; el nombre del proyecto en Vercel es independiente del paquete local `taller-de-reparaciones`).

**Desde GitHub (recomendado):** sube el repositorio, impórtalo en [vercel.com/new](https://vercel.com/new) y deja la configuración por defecto (Framework: Next.js, sin variables de entorno). Cada push a la rama principal publica una nueva versión.

**Desde la terminal:**

```bash
npm i -g vercel@latest   # o instala la CLI a tu manera
vercel login
vercel deploy --prod     # la primera vez vinculará el proyecto a tu cuenta
```

- No hace falta configurar variables de entorno.
- `vercel deploy` sin `--prod` crea una vista previa con URL protegida por Vercel Authentication; para compartir el sitio usa `--prod` o el dominio de producción.
- En este repositorio `.vercel` y `.env*` están ignorados por Git: la vinculación local no se publica.

---

## Estructura del proyecto

```text
.
├── next.config.ts              # Tailwind v4 vía @tailwindcss/turbopack
├── eslint.config.mjs
├── package.json
├── tsconfig.json
└── src/
    ├── app/
    │   ├── globals.css         # Tokens de diseño y estilos base
    │   ├── icon.tsx            # Favicon automático (monograma + colores)
    │   ├── layout.tsx          # Fuentes, metadatos, idioma y tema
    │   └── page.tsx            # Composición de la página
    ├── components/
    │   ├── layout/             # Header, MobileNav, Footer
    │   ├── quote/              # QuoteProvider, QuoteBuilder, QuoteSummary
    │   ├── sections/           # Hero, ServicesCatalog, ServiceDetailDialog,
    │   │                       # PackagesSection, PackageCard, HowItWorks, FaqSection
    │   └── ui/                 # Button, Container, BrandLogo, SectionIntro,
    │                           # CatalogIcon, PartsBadge
    ├── config/
    │   ├── business.ts         # Identidad, logo, zona, WhatsApp, moneda, tema
    │   └── content.ts          # Textos de portada, secciones, FAQ, pie y metadatos
    ├── data/services.ts        # Categorías, equipos, servicios, paquetes y precios
    ├── lib/                    # Utilidades de catálogo, formato, textos y WhatsApp
    └── types/                  # Tipos del catálogo y de la marca
```

---

## Notas de comportamiento

- El cotizador solo muestra servicios y paquetes compatibles con el equipo elegido. Los paquetes se habilitan según los equipos definidos en `services.ts` (en la demo aplican a PC de escritorio y laptop; en Consola la opción aparece deshabilitada).
- Al cotizar un paquete o servicio desde su tarjeta, se preselecciona y la página se desplaza al cotizador.
- En móvil aparece una barra fija con el rango estimado cuando ya hay una selección completa; lleva al resumen.
- El detalle de servicio usa un `<dialog>` nativo (se cierra con `Escape`, con el botón de cerrar o pulsando fuera) y las preguntas frecuentes usan `<details>` nativos.
- El resumen de WhatsApp se arma en el navegador; no se envía ningún dato a un servidor propio.
- Todo el sitio es estático: no hay variables de entorno ni servicios externos además de Google Fonts en la compilación y el enlace a WhatsApp.

---

## Próximas versiones (planeadas)

Estas funciones **no** están implementadas; quedan como siguientes fases:

1. **Seguimiento de reparaciones**: folio por equipo y consulta pública del estado del servicio.
2. **Panel de administración**: alta y edición de servicios, paquetes y precios desde el navegador, y gestión de cotizaciones o citas.
3. **Inventario**: control de refacciones y disponibilidad.

Estas fases requerirán añadir base de datos, autenticación y rutas de servidor.

---

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react.
