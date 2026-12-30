import {
  Cpu,
  GraduationCap,
  Heart,
  Laptop,
  Monitor,
  Scissors,
  Sparkles,
  Store,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { businessConfig } from "@/config/business";
import type { BrandMarkIcon } from "@/types/brand";

type LogoTone = "light" | "dark";

const markIcons: Record<BrandMarkIcon, LucideIcon> = {
  wrench: Wrench,
  laptop: Laptop,
  monitor: Monitor,
  cpu: Cpu,
  sparkles: Sparkles,
  zap: Zap,
  store: Store,
  heart: Heart,
  scissors: Scissors,
  graduation: GraduationCap,
};

const toneStyles: Record<
  LogoTone,
  { mark: string; word: string; accent: string }
> = {
  light: {
    mark: "bg-primary text-on-primary",
    word: "text-foreground",
    accent: "text-primary",
  },
  dark: {
    mark: "bg-on-dark text-dark",
    word: "text-on-dark",
    accent: "text-accent-bright",
  },
};

interface BrandLogoProps {
  tone?: LogoTone;
  href?: string;
  className?: string;
}

/**
 * Logo de texto generado desde businessConfig (name, logo.markIcon y
 * logo.separator). Para usar una imagen propia, sustituye este componente
 * por un <Image> con tu archivo en /public; ver README.
 */
export function BrandLogo({
  tone = "light",
  href = "#inicio",
  className = "",
}: BrandLogoProps) {
  const styles = toneStyles[tone];
  const { name, logo } = businessConfig;
  const MarkIcon = markIcons[logo.markIcon];

  // Separa el nombre en la primera aparición del separador para resaltarlo.
  const separatorIndex = logo.separator ? name.indexOf(logo.separator) : -1;
  const before =
    separatorIndex >= 0 ? name.slice(0, separatorIndex) : name;
  const after =
    separatorIndex >= 0
      ? name.slice(separatorIndex + logo.separator.length)
      : "";

  return (
    <a
      href={href}
      className={`inline-flex min-w-0 items-center gap-2.5 rounded-xl ${className}`}
    >
      <span
        aria-hidden="true"
        className={`grid size-9 shrink-0 place-items-center rounded-xl ${styles.mark}`}
      >
        <MarkIcon className="size-[17px]" strokeWidth={2.5} />
      </span>
      {/* leading-tight y sin nowrap: los nombres largos pueden ocupar dos líneas en móvil. */}
      <span
        className={`min-w-0 font-mono text-[0.9rem] font-extrabold leading-tight tracking-[-0.045em] sm:text-lg ${styles.word}`}
      >
        {before}
        {after ? (
          <>
            <span className={styles.accent}>{logo.separator}</span>
            {after}
          </>
        ) : null}
      </span>
      <span className="sr-only"> — ir al inicio</span>
    </a>
  );
}
