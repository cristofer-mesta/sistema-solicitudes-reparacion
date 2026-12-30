"use client";

import {
  ArrowUpRight,
  Clock,
  Info,
  MessageCircle,
  Monitor,
  Package,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/Button";
import { equipmentIcons } from "@/components/ui/CatalogIcon";
import {
  getEquipmentById,
  getPackageById,
  getServiceById,
  isCompatible,
} from "@/lib/catalog";
import { formatRange } from "@/lib/format";
import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useQuote } from "@/components/quote/QuoteProvider";

/** Resumen en vivo de la cotización y enlace final a WhatsApp. */
export function QuoteSummary() {
  const { equipment, kind, itemId } = useQuote();

  const rawItem =
    kind === "service" ? getServiceById(itemId) : getPackageById(itemId);
  const selection =
    equipment && rawItem && isCompatible(rawItem, equipment)
      ? { equipmentType: getEquipmentById(equipment), item: rawItem }
      : null;

  const whatsappUrl = selection
    ? buildWhatsAppUrl(
        buildQuoteMessage({
          equipmentLabel: selection.equipmentType.label,
          kind,
          itemName: selection.item.name,
          priceFrom: selection.item.priceFrom,
          priceTo: selection.item.priceTo,
          estimatedTime: selection.item.estimatedTime,
          partsExtra: selection.item.partsExtra,
        }),
      )
    : null;

  const EquipmentIcon = selection
    ? equipmentIcons[selection.equipmentType.id]
    : Monitor;
  const ItemIcon = kind === "service" ? Wrench : Package;
  const itemLabel = kind === "service" ? "Servicio" : "Paquete";

  return (
    <aside
      id="resumen-cotizacion"
      aria-label="Resumen de tu cotización"
      className="scroll-mt-20 lg:sticky lg:top-28 lg:scroll-mt-28"
    >
      <div className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card">
        <div className="bg-dark px-6 py-6 text-on-dark sm:px-7">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent-bright">
              <span aria-hidden="true">{"// "}</span>
              Tu estimado
            </p>
            <span className="rounded-full border border-on-dark/20 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-on-dark-muted">
              Precio de ejemplo
            </span>
          </div>

          <div aria-live="polite" aria-atomic="true">
            {selection ? (
              <>
                <p className="mt-5 text-3xl font-extrabold tracking-[-0.04em] sm:text-[2.05rem] sm:leading-tight">
                  {formatRange(
                    selection.item.priceFrom,
                    selection.item.priceTo,
                  )}
                </p>
                <p className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm leading-6 text-on-dark-muted">
                  <Clock
                    aria-hidden="true"
                    className="size-4 shrink-0 text-accent-bright"
                    strokeWidth={2.1}
                  />
                  Tiempo estimado:
                  <span className="font-bold text-on-dark">
                    {selection.item.estimatedTime}
                  </span>
                </p>
              </>
            ) : (
              <>
                <p className="mt-5 text-2xl font-extrabold tracking-[-0.03em]">
                  Tu estimado aparecerá aquí.
                </p>
                <p className="mt-2 text-sm leading-6 text-on-dark-muted">
                  Elige tu equipo y el servicio o paquete que necesitas.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="px-6 py-6 sm:px-7">
          <ul className="space-y-4">
            <SummaryRow
              icon={EquipmentIcon}
              label="Equipo"
              value={
                selection
                  ? selection.equipmentType.label
                  : "Por elegir"
              }
              selected={Boolean(selection)}
            />
            <SummaryRow
              icon={ItemIcon}
              label={itemLabel}
              value={selection ? selection.item.name : "Por elegir"}
              selected={Boolean(selection)}
            />
          </ul>

          {selection ? (
            <div className="mt-5 space-y-3 border-t border-line pt-5">
              <p className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                <span
                  aria-hidden="true"
                  className={`mt-2 size-1.5 shrink-0 rounded-full ${
                    selection.item.partsExtra ? "bg-warn-ink" : "bg-primary"
                  }`}
                />
                <span>
                  {selection.item.partsExtra
                    ? (selection.item.partsNote ??
                      "Las piezas o refacciones se cobran aparte.")
                    : "Sin piezas aparte: el precio incluye los materiales básicos del servicio."}
                </span>
              </p>

              {selection.item.notice ? (
                <p className="flex items-start gap-2.5 rounded-2xl bg-accent-soft px-4 py-3 text-sm font-semibold leading-6 text-accent-ink">
                  <Info
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                    strokeWidth={2.2}
                  />
                  <span>{selection.item.notice}</span>
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-warn-soft px-4 py-3 text-[13px] leading-5 text-warn-ink">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
              strokeWidth={2.2}
            />
            <p>
              El precio final se confirma tras el diagnóstico. Este rango es un
              estimado de ejemplo.
            </p>
          </div>

          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({
                size: "lg",
                className: "mt-5 w-full px-5 text-center text-[15px] sm:text-base",
              })}
            >
              <MessageCircle
                aria-hidden="true"
                className="size-5 shrink-0"
                strokeWidth={2.2}
              />
              Enviar resumen por WhatsApp
              <ArrowUpRight
                aria-hidden="true"
                className="size-[18px] shrink-0"
                strokeWidth={2.4}
              />
            </a>
          ) : (
            <Button size="lg" disabled className="mt-5 w-full">
              <MessageCircle
                aria-hidden="true"
                className="size-5 shrink-0"
                strokeWidth={2.2}
              />
              Completa tu selección
            </Button>
          )}

          <p className="mt-3 text-center text-xs leading-5 text-muted">
            Se abrirá WhatsApp con el mensaje ya escrito. Puedes revisarlo antes
            de enviarlo.
          </p>
        </div>
      </div>
    </aside>
  );
}

interface SummaryRowProps {
  icon: LucideIcon;
  label: string;
  value: string;
  selected: boolean;
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  selected,
}: SummaryRowProps) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${
          selected
            ? "bg-accent-soft text-accent-ink"
            : "bg-surface-soft text-muted"
        }`}
      >
        <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.9} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
        <p
          className={`mt-0.5 text-sm font-extrabold leading-snug ${
            selected ? "text-foreground" : "text-muted"
          }`}
        >
          {value}
        </p>
      </div>
    </li>
  );
}
