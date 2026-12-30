import type { EquipmentId } from "@/types/catalog";

/**
 * TEXTOS DEL SITIO — edita este archivo para cambiar el contenido de las secciones.
 *
 * Acepta estos tokens entre llaves; se sustituyen solos con los datos de
 * src/config/business.ts y src/data/services.ts:
 *   {business}          → nombre del negocio
 *   {zone}              → nombre de la zona (p. ej. "La Laguna")
 *   {cities}            → ciudades separadas por coma ("Lerdo, Gómez Palacio, Torreón")
 *   {zoneSummary}       → "La Laguna: Lerdo, Gómez Palacio y Torreón, México"
 *   {currency}          → moneda ("MXN")
 *   {packageEquipment}  → equipos a los que aplican los paquetes ("PC de escritorio y laptop")
 *
 * Los textos actuales son los de Taller de Reparaciones; sustitúyelos por los de tu negocio.
 * El catálogo, los paquetes y los precios se editan en src/data/services.ts.
 */

export type HeroHighlightIcon = "confirmed" | "location" | "whatsapp";
export type HowItWorksIcon = "chat" | "dropoff" | "confirm";

export interface HeroHighlight {
  icon: HeroHighlightIcon;
  text: string;
}

export interface HeroTicketRow {
  equipment: EquipmentId;
  detail: string;
}

export interface HowItWorksStep {
  icon: HowItWorksIcon;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContent {
  meta: {
    /** Título de la pestaña después de "NombreDelNegocio | ". */
    title: string;
    /** Descripción para buscadores y al compartir el enlace. */
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    descriptionLead: string;
    descriptionHighlight: string;
    descriptionTail: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: HeroHighlight[];
    ticket: {
      eyebrow: string;
      status: string;
      titleLead: string;
      titleAccent: string;
      rows: HeroTicketRow[];
      footerLeft: string;
      footerRight: string;
      /**
       * id del servicio que aparece como tarjeta flotante («Precio de ejemplo»).
       * Usa null para ocultar la tarjeta.
       */
      featuredServiceId: string | null;
      featuredLabel: string;
    };
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    priceNotice: string;
  };
  packages: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
  };
  quote: {
    eyebrow: string;
    title: string;
    description: string;
    packagesUnavailableNote: string;
    /**
     * Mensajes placeholder que se abren en WhatsApp. Personalízalos con el
     * tono de tu negocio; {business} se sustituye por tu nombre.
     */
    whatsapp: {
      /** Primera línea del mensaje que se abre en WhatsApp. */
      greeting: string;
      /** Nota final del mensaje. */
      disclaimer: string;
      serviceLabel: string;
      packageLabel: string;
    };
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    description: string;
    steps: HowItWorksStep[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: FaqItem[];
    whatsapp: {
      title: string;
      description: string;
      cta: string;
      /** Mensaje placeholder del botón «Preguntar». */
      message: string;
    };
  };
  footer: {
    navTitle: string;
    description: string;
    zoneTitle: string;
    zoneNote: string;
    priceNote: string;
    /** Etiqueta que se muestra mientras isProvisionalName sea true. */
    provisionalLabel: string;
  };
}

export const siteContent: SiteContent = {
  meta: {
    title: "Mantenimiento básico para PC, laptop y consolas",
    description:
      "Catálogo de servicios, paquetes y cotizador para mantenimiento básico de PC, laptop y consolas en {zone}: {cities}.",
  },
  hero: {
    eyebrow: "Taller de mantenimiento básico",
    title: "Mantenimiento básico",
    titleAccent: "para tu equipo.",
    descriptionLead: "Limpieza, software y ajustes de rendimiento para",
    descriptionHighlight: "PC, laptop y consolas",
    descriptionTail:
      "en {zone}. Cotiza en línea y confirma el precio antes de trabajar.",
    primaryCta: "Cotizar mi equipo",
    secondaryCta: "Ver servicios",
    highlights: [
      { icon: "confirmed", text: "Precio confirmado antes de trabajar" },
      { icon: "location", text: "Atención en {zone}" },
      { icon: "whatsapp", text: "Cotización por WhatsApp" },
    ],
    ticket: {
      eyebrow: "Cotización en línea",
      status: "En línea",
      titleLead: "Elige tu equipo.",
      titleAccent: "Nosotros te decimos cómo sigue.",
      rows: [
        { equipment: "desktop", detail: "Limpieza, armado, SSD y software" },
        { equipment: "laptop", detail: "Pasta térmica, batería, SSD y software" },
        { equipment: "console", detail: "Limpieza, pasta térmica y sistema" },
      ],
      footerLeft: "Estimado al instante",
      footerRight: "3 pasos",
      featuredServiceId: "diagnostico-fallas",
      featuredLabel: "Precio de ejemplo",
    },
  },
  services: {
    eyebrow: "Servicios",
    title: "Lo que podemos hacer por tu equipo.",
    description:
      "Elige una categoría y toca cualquier servicio para ver qué incluye, qué no y su precio desde.",
    priceNotice:
      "Los precios son de ejemplo y están en {currency}. El precio final se confirma tras el diagnóstico; si el servicio lleva pieza aparte, se indica en la tarjeta.",
  },
  packages: {
    eyebrow: "Paquetes",
    title: "Combinaciones listas para tu equipo.",
    description:
      "Servicios que se complementan, agrupados para que sea más fácil decidir. Todos son para {packageEquipment}.",
    note: "Los montos son rangos estimados de ejemplo. El precio final se confirma tras el diagnóstico.",
  },
  quote: {
    eyebrow: "Cotizador",
    title: "Arma tu cotización en un minuto.",
    description:
      "Elige tu equipo y lo que necesitas. Te mostramos un rango estimado y puedes enviarlo por WhatsApp.",
    packagesUnavailableNote:
      "Los paquetes están disponibles solo para {packageEquipment}.",
    whatsapp: {
      greeting: "Hola, {business}. Quiero cotizar:",
      disclaimer:
        "Entiendo que el precio final se confirma después del diagnóstico.",
      serviceLabel: "Servicio",
      packageLabel: "Paquete",
    },
  },
  howItWorks: {
    eyebrow: "Cómo funciona",
    title: "Tres pasos, sin sorpresas.",
    description:
      "Primero cotizas, después coordinas la entrega y el precio se confirma antes de trabajar en tu equipo.",
    steps: [
      {
        icon: "chat",
        title: "Cotizas",
        description:
          "Elige tu equipo y el servicio o paquete que necesitas. Verás un rango de precio y tiempo estimado al instante.",
      },
      {
        icon: "dropoff",
        title: "Entregas tu equipo",
        description:
          "Escríbenos por WhatsApp para coordinar la entrega de tu equipo.",
      },
      {
        icon: "confirm",
        title: "Se confirma el precio",
        description:
          "Tras el diagnóstico te confirmamos el precio final antes de empezar cualquier trabajo.",
      },
    ],
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Lo que conviene saber antes de cotizar.",
    description:
      "Respuestas cortas sobre respaldos, piezas, precios y la zona donde atendemos.",
    items: [
      {
        question: "¿Se respaldan mis archivos antes de formatear?",
        answer:
          "Sí. En el formateo con respaldo copiamos primero las fotos, documentos y archivos que acordemos. No realizamos recuperación de archivos borrados.",
      },
      {
        question: "¿Las piezas se cobran aparte?",
        answer:
          "Las refacciones como memoria RAM, SSD, baterías, teclados o pantallas se cobran aparte. En cada servicio o paquete se indica si lleva pieza aparte; el precio mostrado corresponde al servicio.",
      },
      {
        question: "¿El precio que veo es el final?",
        answer:
          "No. Los precios son estimados de ejemplo. Después del diagnóstico te confirmamos el precio final antes de empezar a trabajar.",
      },
      {
        question: "¿Qué necesito para activar Windows u Office?",
        answer:
          "Solo tu licencia. La activación de Windows y Office se realiza únicamente con la licencia del cliente; no vendemos licencias ni suscripciones.",
      },
      {
        question: "¿En qué zona atienden?",
        answer:
          "Atendemos en {zoneSummary}. Escríbenos por WhatsApp para coordinar la entrega de tu equipo.",
      },
    ],
    whatsapp: {
      title: "¿Tienes otra duda?",
      description:
        "Escríbenos por WhatsApp y te respondemos antes de que lleves tu equipo.",
      cta: "Preguntar",
      message:
        "Hola, {business}. Tengo una duda sobre el mantenimiento de mi equipo.",
    },
  },
  footer: {
    navTitle: "Navegación",
    description:
      "Mantenimiento básico para PC, laptop y consolas en {zone}. Cotiza en línea y confirma el precio antes de trabajar.",
    zoneTitle: "Zona de atención",
    zoneNote:
      "Cotiza primero y coordina la entrega de tu equipo por WhatsApp.",
    priceNote: "Precios de ejemplo en {currency}, sujetos a diagnóstico.",
    provisionalLabel: "Nombre provisional",
  },
};
