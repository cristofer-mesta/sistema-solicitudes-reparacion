"use client";

import { ArrowUpRight, Check, Clock, Info } from "lucide-react";
import { formatPriceFrom } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { CatalogIcon } from "@/components/ui/CatalogIcon";
import { PartsBadge } from "@/components/ui/PartsBadge";
import { useQuote } from "@/components/quote/QuoteProvider";
import type { ServicePackage } from "@/types/catalog";

interface PackageCardProps {
  pkg: ServicePackage;
}

/** Tarjeta de paquete; preselecciona el paquete y lleva al cotizador. */
export function PackageCard({ pkg }: PackageCardProps) {
  const { requestQuote, equipment, kind, itemId } = useQuote();
  const isSelected =
    kind === "package" &&
    itemId === pkg.id &&
    equipment !== null &&
    pkg.equipment.includes(equipment);

  return (
    <article
      className={`flex h-full flex-col rounded-[1.75rem] border bg-surface p-5 text-foreground shadow-card transition-colors sm:p-6 ${
        isSelected ? "border-accent-ink" : "border-line"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
          <CatalogIcon name={pkg.icon} className="size-6" />
        </span>
        <PartsBadge partsExtra={pkg.partsExtra} />
      </div>

      <h3 className="mt-5 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-foreground">
        {pkg.name}
      </h3>
      <p className="mt-2 text-pretty text-sm leading-6 text-muted">
        {pkg.tagline}
      </p>

      <div className="mt-5 border-y border-line py-4">
        <p className="flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
            Desde
          </span>
          <span className="text-2xl font-extrabold tracking-[-0.03em] text-foreground">
            {formatPriceFrom(pkg.priceFrom)}
          </span>
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-muted">
          <Clock
            aria-hidden="true"
            className="size-4 shrink-0"
            strokeWidth={2.1}
          />
          {pkg.estimatedTime}
        </p>
      </div>

      <div className="mt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
          Incluye
        </p>
        <ul className="mt-3 space-y-2.5">
          {pkg.includes.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-6 text-foreground-soft"
            >
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                <Check
                  aria-hidden="true"
                  className="size-3"
                  strokeWidth={3}
                />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {pkg.partsExtra && pkg.partsNote ? (
        <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-warn-ink">
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
            strokeWidth={2.2}
          />
          <span>{pkg.partsNote}</span>
        </p>
      ) : null}

      {pkg.notice ? (
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-accent-soft px-3 py-2.5 text-xs font-semibold leading-5 text-accent-ink">
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
            strokeWidth={2.2}
          />
          <span>{pkg.notice}</span>
        </p>
      ) : null}

      <div className="mt-auto pt-6">
        <Button
          size="md"
          onClick={() => requestQuote("package", pkg.id)}
          className="w-full"
        >
          Cotizar este paquete
          <span className="sr-only"> {pkg.name}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-[18px] shrink-0"
            strokeWidth={2.4}
          />
        </Button>
      </div>
    </article>
  );
}
