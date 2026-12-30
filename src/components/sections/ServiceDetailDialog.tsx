"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { ArrowUpRight, Check, Clock, Info, X } from "lucide-react";
import { categories } from "@/data/services";
import { formatPriceFrom, formatRange } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { CatalogIcon } from "@/components/ui/CatalogIcon";
import { PartsBadge } from "@/components/ui/PartsBadge";
import { useQuote } from "@/components/quote/QuoteProvider";
import type { Service } from "@/types/catalog";

interface ServiceDetailDialogProps {
  service: Service | null;
  onClose: () => void;
}

/** Ventana modal nativa con el detalle completo de un servicio. */
export function ServiceDetailDialog({
  service,
  onClose,
}: ServiceDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { requestQuote } = useQuote();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (service && !dialog.open) {
      dialog.showModal();
    } else if (!service && dialog.open) {
      dialog.close();
    }
  }, [service]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close();
    }
  };

  const handleQuote = () => {
    if (!service) return;
    requestQuote("service", service.id);
    dialogRef.current?.close();
    onClose();
  };

  const categoryLabel = service
    ? (categories.find((category) => category.id === service.categoryId)
        ?.label ?? "Servicio")
    : "Servicio";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="service-detail-title"
      onClose={onClose}
      onClick={handleBackdropClick}
      className="m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-[2rem] border border-line bg-surface p-0 text-foreground shadow-float"
    >
      {service ? (
        <div className="max-h-[90dvh] overflow-y-auto overscroll-contain">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface/95 px-5 py-3.5 backdrop-blur-md sm:px-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden="true">{"// "}</span>
              {categoryLabel}
            </p>
            <button
              type="button"
              aria-label="Cerrar detalle"
              onClick={() => dialogRef.current?.close()}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong bg-surface text-foreground transition-colors hover:bg-surface-soft"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={2.3} />
            </button>
          </div>

          <div className="px-5 pb-6 pt-5 sm:px-7 sm:pb-8 sm:pt-6">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-ink sm:size-14">
                <CatalogIcon
                  name={service.icon}
                  className="size-6 sm:size-7"
                />
              </span>
              <div className="min-w-0 flex-1">
                <h2
                  id="service-detail-title"
                  className="text-balance text-[1.45rem] font-extrabold leading-[1.12] tracking-[-0.035em] text-foreground sm:text-3xl"
                >
                  {service.name}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <PartsBadge partsExtra={service.partsExtra} />
                  {service.partsExtra && service.partsNote ? (
                    <span className="text-xs leading-5 text-muted">
                      {service.partsNote}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <p className="mt-4 text-pretty text-[15px] leading-7 text-muted sm:text-base">
              {service.shortDescription}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line bg-background p-4">
                <dt className="text-[11px] font-bold uppercase tracking-[0.13em] text-muted">
                  Precio desde
                </dt>
                <dd className="mt-1 text-xl font-extrabold tracking-[-0.025em] text-foreground sm:text-2xl">
                  {formatPriceFrom(service.priceFrom)}
                </dd>
                <dd className="mt-1 text-[11px] leading-5 text-muted sm:text-xs">
                  Rango estimado:{" "}
                  {formatRange(service.priceFrom, service.priceTo)}
                </dd>
              </div>
              <div className="rounded-2xl border border-line bg-background p-4">
                <dt className="text-[11px] font-bold uppercase tracking-[0.13em] text-muted">
                  Tiempo estimado
                </dt>
                <dd className="mt-1 flex items-start gap-2 text-base font-extrabold leading-snug tracking-[-0.02em] text-foreground sm:text-lg">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-primary sm:size-5"
                    strokeWidth={2.1}
                  />
                  <span>{service.estimatedTime}</span>
                </dd>
                <dd className="mt-1 text-[11px] leading-5 text-muted sm:text-xs">
                  Puede variar tras revisar el equipo.
                </dd>
              </div>
            </dl>

            {service.notice ? (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-accent-soft px-4 py-3.5 text-sm font-semibold leading-6 text-accent-ink">
                <Info
                  aria-hidden="true"
                  className="mt-0.5 size-[18px] shrink-0"
                  strokeWidth={2.2}
                />
                <p>{service.notice}</p>
              </div>
            ) : null}

            <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-6">
              <section aria-labelledby="service-includes-title">
                <h3
                  id="service-includes-title"
                  className="text-xs font-extrabold uppercase tracking-[0.14em] text-foreground"
                >
                  Qué incluye
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {service.includes.map((item) => (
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
              </section>

              <section aria-labelledby="service-excludes-title">
                <h3
                  id="service-excludes-title"
                  className="text-xs font-extrabold uppercase tracking-[0.14em] text-foreground"
                >
                  Qué no incluye
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {service.excludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-6 text-muted"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-warn-soft text-warn-ink">
                        <X
                          aria-hidden="true"
                          className="size-3"
                          strokeWidth={3}
                        />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-muted">
                El precio final se confirma tras el diagnóstico.
              </p>
              <Button
                size="lg"
                onClick={handleQuote}
                className="w-full sm:w-auto sm:shrink-0"
              >
                Cotizar este servicio
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-[18px]"
                  strokeWidth={2.4}
                />
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
