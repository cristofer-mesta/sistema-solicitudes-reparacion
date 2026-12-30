import type { BrandMarkIcon } from "@/types/brand";

/**
 * IDENTIDAD DEL NEGOCIO — edita este archivo para adaptar la plantilla.
 *
 * Los valores actuales son la configuración de ejemplo de «Taller de
 * Reparaciones». Para otro negocio, cambia:
 * - name / isProvisionalName / logo
 * - zone (zona y ciudades que aparecen en el pie, FAQ y metadatos)
 * - whatsappNumber (solo dígitos, con código de país; México: 52 + 10 dígitos)
 * - locale / currency / currencySymbol
 * - theme (debe coincidir con los tokens de src/app/globals.css)
 *
 * Los textos de las secciones viven en src/config/content.ts.
 * El catálogo, paquetes y precios viven en src/data/services.ts.
 */
export const businessConfig = {
  /** Nombre visible en logo, pie de página, metadatos y mensajes de WhatsApp. */
  name: "Taller de Reparaciones",
  /** Muestra la etiqueta «Nombre provisional» en el pie mientras sea true. */
  isProvisionalName: false,

  logo: {
    /** Icono del cuadro de marca. Opciones en src/types/brand.ts. */
    markIcon: "wrench" as BrandMarkIcon,
    /**
     * Caracteres del nombre que se pintan con el color de acento.
     * Si el nombre no los contiene, se muestra el nombre completo sin resaltar.
     * Usa "" para no resaltar nada.
     */
    separator: "",
  },

  zone: {
    name: "La Laguna",
    cities: ["Lerdo", "Gómez Palacio", "Torreón"],
    country: "México",
  },

  /**
   * Número de WhatsApp que recibe las cotizaciones (solo dígitos, sin "+" ni
   * espacios, con código de país; México: 52 + 10 dígitos).
   *
   * ⚠ PLACEHOLDER: el número actual es de ejemplo y no pertenece a nadie.
   * Sustitúyelo por tu número real antes de publicar el sitio.
   */
  whatsappNumber: "5210000000000",

  /** Formato de números y fechas (etiqueta BCP 47, p. ej. "es-MX", "es-AR", "en-US"). */
  locale: "es-MX",
  /** Código de moneda que se muestra junto a los precios. */
  currency: "MXN",
  /** Símbolo que se antepone a los montos. */
  currencySymbol: "$",

  theme: {
    /**
     * Color de la barra del navegador. Debe coincidir con --background en globals.css.
     */
    themeColor: "#f4f2ec",
    /**
     * Colores del favicon automático (src/app/icon.tsx). Deben coincidir con
     * --primary y --on-primary en globals.css.
     */
    faviconBackground: "#1f5a46",
    faviconForeground: "#ffffff",
  },
} as const;
