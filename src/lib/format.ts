import { businessConfig } from "@/config/business";

const numberFormatter = new Intl.NumberFormat(businessConfig.locale, {
  maximumFractionDigits: 0,
});

/** Devuelve, por ejemplo, "$1,200" (símbolo y formato salen de businessConfig). */
export function formatMoney(amount: number): string {
  return `${businessConfig.currencySymbol}${numberFormatter.format(amount)}`;
}

/** Devuelve, por ejemplo, "$1,200 – $1,700 MXN". */
export function formatRange(from: number, to: number): string {
  if (from === to) return `${formatMoney(from)} ${businessConfig.currency}`;
  return `${formatMoney(from)} – ${formatMoney(to)} ${businessConfig.currency}`;
}

export function formatPriceFrom(amount: number): string {
  return `${formatMoney(amount)} ${businessConfig.currency}`;
}
