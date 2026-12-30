import {
  ArrowLeftRight,
  BadgeCheck,
  BatteryCharging,
  Cog,
  FolderOpen,
  Gamepad2,
  Gauge,
  GraduationCap,
  HardDrive,
  Keyboard,
  Laptop,
  MemoryStick,
  Monitor,
  PcCase,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Thermometer,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CatalogIconName, EquipmentId } from "@/types/catalog";

const iconMap: Record<CatalogIconName, LucideIcon> = {
  sparkles: Sparkles,
  thermometer: Thermometer,
  memory: MemoryStick,
  storage: HardDrive,
  battery: BatteryCharging,
  keyboard: Keyboard,
  diagnostic: Stethoscope,
  build: PcCase,
  format: RefreshCw,
  system: Laptop,
  activation: BadgeCheck,
  drivers: Cog,
  virus: ShieldCheck,
  performance: Gauge,
  backup: FolderOpen,
  migration: ArrowLeftRight,
  console: Gamepad2,
  consoleReset: RotateCcw,
  maintenance: Wrench,
  revive: Zap,
  school: GraduationCap,
  gaming: Gamepad2,
};

export const equipmentIcons: Record<EquipmentId, LucideIcon> = {
  desktop: Monitor,
  laptop: Laptop,
  console: Gamepad2,
};

interface CatalogIconProps {
  name: CatalogIconName;
  className?: string;
  strokeWidth?: number;
}

/** Traduce el nombre de icono guardado en los datos a un componente de lucide-react. */
export function CatalogIcon({
  name,
  className = "",
  strokeWidth = 1.9,
}: CatalogIconProps) {
  const Icon = iconMap[name];

  return (
    <Icon aria-hidden="true" className={className} strokeWidth={strokeWidth} />
  );
}
