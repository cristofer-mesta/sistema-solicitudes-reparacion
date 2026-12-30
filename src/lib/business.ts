import { businessConfig } from "@/config/business";
import { equipmentTypes, packages } from "@/data/services";

/** Une una lista en español: "A", "A y B", "A, B y C". */
export function formatList(items: readonly string[], conjunction = "y"): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];

  const head = items.slice(0, -1).join(", ");
  return `${head} ${conjunction} ${items[items.length - 1]}`;
}

/** Devuelve "La Laguna: Lerdo, Gómez Palacio y Torreón, México". */
export function getZoneSummary(): string {
  const { name, country } = businessConfig.zone;
  const cities: readonly string[] = businessConfig.zone.cities;

  if (cities.length === 0) return `${name}, ${country}`;
  return `${name}: ${formatList(cities)}, ${country}`;
}

/**
 * Equipos a los que aplican los paquetes, según src/data/services.ts.
 * Con el catálogo de ejemplo devuelve "PC de escritorio y laptop".
 */
export function getPackageEquipmentSummary(): string {
  const packageEquipmentIds = new Set(
    packages.flatMap((pkg) => pkg.equipment),
  );
  const labels = equipmentTypes
    .filter((type) => packageEquipmentIds.has(type.id))
    .map((type) => type.label);

  return formatList(labels);
}

/** Palabras que no cuentan para las iniciales del monograma. */
const CONNECTOR_WORDS = new Set([
  "de",
  "del",
  "la",
  "las",
  "los",
  "el",
  "y",
  "e",
  "en",
]);

/**
 * Monograma del favicon automático: "C//" si el nombre contiene el separador
 * del logo, o las iniciales de las dos primeras palabras significativas
 * ("Taller de Reparaciones" → "TR").
 */
export function getBrandMonogram(): string {
  const { name, logo } = businessConfig;

  if (logo.separator && name.includes(logo.separator)) {
    const firstPart = name.split(logo.separator)[0].trim();
    if (firstPart) {
      return `${firstPart.charAt(0).toUpperCase()}${logo.separator}`;
    }
  }

  const words = name.split(/\s+/).filter(Boolean);
  const significant = words.filter(
    (word) => !CONNECTOR_WORDS.has(word.toLowerCase()),
  );
  const source = significant.length > 0 ? significant : words;

  if (source.length === 0) return "?";
  if (source.length === 1) return source[0].slice(0, 2).toUpperCase();
  return source
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

/**
 * Sustituye los tokens de src/config/content.ts ({business}, {zone},
 * {cities}, {zoneSummary}, {currency}, {packageEquipment}).
 */
export function fillTemplate(
  template: string,
  extra: Record<string, string> = {},
): string {
  const values: Record<string, string> = {
    business: businessConfig.name,
    zone: businessConfig.zone.name,
    cities: formatList(businessConfig.zone.cities),
    zoneSummary: getZoneSummary(),
    currency: businessConfig.currency,
    packageEquipment: getPackageEquipmentSummary(),
    ...extra,
  };

  return template.replace(
    /\{(\w+)\}/g,
    (match, key: string) => values[key] ?? match,
  );
}
