import {
  equipmentTypes,
  packages,
  services,
} from "@/data/services";
import type {
  CategoryId,
  EquipmentId,
  EquipmentType,
  QuoteKind,
  Service,
  ServicePackage,
} from "@/types/catalog";

export function getServiceById(id: string | null | undefined): Service | undefined {
  if (!id) return undefined;
  return services.find((service) => service.id === id);
}

export function getPackageById(id: string | null | undefined): ServicePackage | undefined {
  if (!id) return undefined;
  return packages.find((item) => item.id === id);
}

export function getEquipmentById(id: EquipmentId): EquipmentType {
  return equipmentTypes.find((equipment) => equipment.id === id) ?? equipmentTypes[0];
}

export function getServicesByCategory(categoryId: CategoryId): Service[] {
  return services.filter((service) => service.categoryId === categoryId);
}

export function isCompatible(
  item: Pick<Service, "equipment">,
  equipment: EquipmentId | null,
): boolean {
  return equipment !== null && item.equipment.includes(equipment);
}

export function getCompatibleServices(equipment: EquipmentId | null): Service[] {
  if (!equipment) return [];
  return services.filter((service) => isCompatible(service, equipment));
}

export function getCompatiblePackages(equipment: EquipmentId | null): ServicePackage[] {
  if (!equipment) return [];
  return packages.filter((item) => isCompatible(item, equipment));
}

export function getQuoteItem(
  kind: QuoteKind,
  id: string | null,
): Service | ServicePackage | undefined {
  return kind === "service" ? getServiceById(id) : getPackageById(id);
}

/**
 * Elige un equipo compatible cuando el usuario cotiza desde una tarjeta.
 * Preferimos laptop cuando el servicio o paquete la admite.
 */
export function getPreferredEquipment(
  item: Pick<Service, "equipment">,
): EquipmentId {
  if (item.equipment.includes("laptop")) return "laptop";
  return item.equipment[0];
}

export function getItemKindLabel(kind: QuoteKind): string {
  return kind === "service" ? "Servicio" : "Paquete";
}
