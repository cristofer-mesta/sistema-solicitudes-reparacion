export type CategoryId = "hardware" | "software" | "consola";

export type EquipmentId = "desktop" | "laptop" | "console";

export type QuoteKind = "service" | "package";

/**
 * Nombres de iconos disponibles en el catálogo.
 * El mapeo a componentes de lucide-react vive en components/ui/CatalogIcon.tsx.
 */
export type CatalogIconName =
  | "sparkles"
  | "thermometer"
  | "memory"
  | "storage"
  | "battery"
  | "keyboard"
  | "diagnostic"
  | "build"
  | "format"
  | "system"
  | "activation"
  | "drivers"
  | "virus"
  | "performance"
  | "backup"
  | "migration"
  | "console"
  | "consoleReset"
  | "maintenance"
  | "revive"
  | "school"
  | "gaming";

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
}

export interface EquipmentType {
  id: EquipmentId;
  label: string;
  description: string;
}

export interface Service {
  id: string;
  categoryId: CategoryId;
  name: string;
  shortDescription: string;
  icon: CatalogIconName;
  /** Precio mínimo de ejemplo (sin piezas aparte). La moneda sale de businessConfig. */
  priceFrom: number;
  /** Precio máximo de ejemplo para el rango estimado. */
  priceTo: number;
  estimatedTime: string;
  /** true cuando alguna refacción o pieza se cobra aparte. */
  partsExtra: boolean;
  partsNote?: string;
  includes: string[];
  excludes: string[];
  /** Equipos para los que aplica el servicio. */
  equipment: EquipmentId[];
  /** Aclaración importante que se muestra en el detalle. */
  notice?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  icon: CatalogIconName;
  /** Precio mínimo de ejemplo (sin piezas aparte). La moneda sale de businessConfig. */
  priceFrom: number;
  /** Precio máximo de ejemplo para el rango estimado. */
  priceTo: number;
  estimatedTime: string;
  partsExtra: boolean;
  partsNote?: string;
  includes: string[];
  excludes: string[];
  equipment: EquipmentId[];
  notice?: string;
  /** Servicios existentes que componen el paquete. */
  serviceIds: string[];
}
