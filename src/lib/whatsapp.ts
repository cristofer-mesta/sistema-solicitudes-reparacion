import { businessConfig } from "@/config/business";
import { siteContent } from "@/config/content";
import { fillTemplate } from "@/lib/business";
import { formatRange } from "@/lib/format";
import type { QuoteKind } from "@/types/catalog";

interface QuoteMessageInput {
  equipmentLabel: string;
  kind: QuoteKind;
  itemName: string;
  priceFrom: number;
  priceTo: number;
  estimatedTime: string;
  partsExtra: boolean;
}

/** Construye el resumen que se envía por WhatsApp. */
export function buildQuoteMessage({
  equipmentLabel,
  kind,
  itemName,
  priceFrom,
  priceTo,
  estimatedTime,
  partsExtra,
}: QuoteMessageInput): string {
  const { whatsapp } = siteContent.quote;
  const kindLabel =
    kind === "service" ? whatsapp.serviceLabel : whatsapp.packageLabel;
  const lines = [
    fillTemplate(whatsapp.greeting),
    "",
    `• Equipo: ${equipmentLabel}`,
    `• ${kindLabel}: ${itemName}`,
    `• Precio estimado: ${formatRange(priceFrom, priceTo)}`,
    `• Tiempo estimado: ${estimatedTime}`,
  ];

  if (partsExtra) {
    lines.push("• Piezas: se cobran aparte");
  }

  lines.push("", whatsapp.disclaimer);

  return lines.join("\n");
}

/** Abre un chat de WhatsApp con el mensaje ya escrito. */
export function buildWhatsAppUrl(message: string): string {
  const number = businessConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
