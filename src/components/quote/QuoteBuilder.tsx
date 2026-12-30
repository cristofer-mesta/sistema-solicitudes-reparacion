"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Check, Clock, Package, Wrench } from "lucide-react";
import { siteContent } from "@/config/content";
import { equipmentTypes } from "@/data/services";
import {
  getCompatiblePackages,
  getCompatibleServices,
  getQuoteItem,
  isCompatible,
} from "@/lib/catalog";
import { fillTemplate } from "@/lib/business";
import { formatPriceFrom, formatRange } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { CatalogIcon, equipmentIcons } from "@/components/ui/CatalogIcon";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { useQuote } from "@/components/quote/QuoteProvider";
import { QuoteSummary } from "@/components/quote/QuoteSummary";
import type { QuoteKind, Service, ServicePackage } from "@/types/catalog";

type QuoteOption = Service | ServicePackage;

/**
 * Cotizador de la v1. El QuoteProvider que lo envuelve vive en la página para
 * compartir la selección con las tarjetas de paquetes y servicios.
 */
export function QuoteBuilder() {
  const {
    equipment,
    kind,
    itemId,
    scrollToken,
    selectEquipment,
    selectKind,
    selectItem,
  } = useQuote();

  const [isQuoteInView, setIsQuoteInView] = useState(false);
  const [isSummaryVisible, setIsSummaryVisible] = useState(false);

  // Lleva al cotizador cuando el usuario pulsa "Cotizar" en una tarjeta o paquete.
  useEffect(() => {
    if (scrollToken === 0) return;

    const target = document.getElementById("cotizar");
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [scrollToken]);

  // Muestra u oculta la barra móvil de resumen según la posición en la página.
  useEffect(() => {
    const quoteSection = document.getElementById("cotizar");
    const summary = document.getElementById("resumen-cotizacion");
    if (!quoteSection || !summary) return;

    const quoteObserver = new IntersectionObserver(
      ([entry]) => setIsQuoteInView(entry.isIntersecting),
      { threshold: 0.04 },
    );
    const summaryObserver = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );

    quoteObserver.observe(quoteSection);
    summaryObserver.observe(summary);

    return () => {
      quoteObserver.disconnect();
      summaryObserver.disconnect();
    };
  }, []);

  const serviceOptions = getCompatibleServices(equipment);
  const packageOptions = getCompatiblePackages(equipment);
  const options: QuoteOption[] =
    kind === "service" ? serviceOptions : packageOptions;

  const rawItem = getQuoteItem(kind, itemId);
  const selectedItem =
    equipment && rawItem && isCompatible(rawItem, equipment) ? rawItem : null;

  const showMobileBar =
    selectedItem !== null && isQuoteInView && !isSummaryVisible;

  const handleKindChange = (nextKind: QuoteKind) => {
    if (nextKind === "package" && packageOptions.length === 0) return;
    selectKind(nextKind);
  };

  return (
    <section
      id="cotizar"
      className="scroll-mt-16 bg-surface-soft py-16 sm:py-20 lg:scroll-mt-20 lg:py-28"
    >
      <Container>
        <SectionIntro
          eyebrow={siteContent.quote.eyebrow}
          title={siteContent.quote.title}
          description={siteContent.quote.description}
        />

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)] lg:gap-8">
          <div className="rounded-[2rem] border border-line bg-surface p-5 shadow-card sm:p-7 lg:p-8">
            {/* Paso 1: equipo */}
            <div>
              <StepTitle number={1} title="Elige tu equipo" />
              <div
                role="group"
                aria-label="Tipo de equipo"
                className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3"
              >
                {equipmentTypes.map((item) => {
                  const Icon = equipmentIcons[item.id];
                  const isSelected = equipment === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => selectEquipment(item.id)}
                      className={`relative flex min-h-[6.25rem] flex-col items-center justify-center gap-2 rounded-2xl border-2 px-2 py-3 text-center transition-colors sm:min-h-[6.5rem] ${
                        isSelected
                          ? "border-primary bg-accent-soft text-accent-ink"
                          : "border-line-strong bg-surface text-foreground hover:border-primary hover:bg-background"
                      }`}
                    >
                      <span
                        className={`grid size-10 place-items-center rounded-xl ${
                          isSelected
                            ? "bg-primary text-on-primary"
                            : "bg-surface-soft text-foreground-soft"
                        }`}
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-5"
                          strokeWidth={1.9}
                        />
                      </span>
                      <span className="text-xs font-extrabold leading-tight sm:text-sm">
                        {item.label}
                      </span>
                      {isSelected ? (
                        <span
                          aria-hidden="true"
                          className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-primary text-on-primary"
                        >
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paso 2: servicio o paquete */}
            <div className="mt-8 border-t border-line pt-7">
              <StepTitle number={2} title="¿Qué necesitas?" />

              {!equipment ? (
                <div className="mt-4 rounded-2xl border border-dashed border-line-strong bg-background px-5 py-8 text-center">
                  <p className="text-sm font-extrabold text-foreground">
                    Primero elige tu equipo
                  </p>
                  <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-muted">
                    Así te mostramos solo los servicios y paquetes disponibles
                    para él.
                  </p>
                </div>
              ) : (
                <>
                  <div
                    role="group"
                    aria-label="Elegir servicio o paquete"
                    className="mt-4 flex w-full rounded-2xl bg-surface-soft p-1.5 sm:inline-flex sm:w-auto"
                  >
                    <KindButton
                      active={kind === "service"}
                      count={serviceOptions.length}
                      icon={Wrench}
                      label="Servicios"
                      onClick={() => handleKindChange("service")}
                    />
                    <KindButton
                      active={kind === "package"}
                      count={packageOptions.length}
                      disabled={packageOptions.length === 0}
                      icon={Package}
                      label="Paquetes"
                      onClick={() => handleKindChange("package")}
                    />
                  </div>

                  {packageOptions.length === 0 ? (
                    <p className="mt-3 text-xs leading-5 text-muted">
                      {fillTemplate(
                        siteContent.quote.packagesUnavailableNote,
                      )}
                    </p>
                  ) : null}

                  <p className="mt-4 text-sm leading-6 text-muted">
                    {kind === "service"
                      ? "Elige el servicio que necesitas para ver tu estimado."
                      : "Elige el paquete que mejor se adapte a lo que buscas."}
                  </p>

                  <div
                    role="group"
                    aria-label={
                      kind === "service"
                        ? "Servicios disponibles"
                        : "Paquetes disponibles"
                    }
                    className="mt-3 grid gap-2.5 sm:grid-cols-2"
                  >
                    {options.map((option) => (
                      <QuoteOption
                        key={option.id}
                        option={option}
                        selected={itemId === option.id}
                        onSelect={() => selectItem(option.id)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <QuoteSummary />
        </div>
      </Container>

      {showMobileBar && selectedItem ? (
        <div className="fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-40 px-4 lg:hidden">
          <div className="mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-line-strong bg-surface p-2 pl-4 shadow-float">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                Tu estimado
              </p>
              <p className="truncate text-sm font-extrabold text-foreground">
                {formatRange(selectedItem.priceFrom, selectedItem.priceTo)}
              </p>
            </div>
            <ButtonLink href="#resumen-cotizacion" size="sm" className="shrink-0">
              Ver resumen
              <ArrowDown
                aria-hidden="true"
                className="size-4"
                strokeWidth={2.4}
              />
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function StepTitle({ number, title }: { number: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-mono text-xs font-bold text-on-primary">
        {number}
      </span>
      <h3 className="text-lg font-extrabold tracking-[-0.02em] text-foreground">
        {title}
      </h3>
    </div>
  );
}

interface KindButtonProps {
  active: boolean;
  count: number;
  disabled?: boolean;
  icon: typeof Wrench;
  label: string;
  onClick: () => void;
}

function KindButton({
  active,
  count,
  disabled = false,
  icon: Icon,
  label,
  onClick,
}: KindButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-extrabold transition-colors disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none ${
        active
          ? "bg-surface text-foreground shadow-card"
          : "text-muted hover:text-foreground"
      }`}
    >
      <Icon aria-hidden="true" className="size-4" strokeWidth={2.2} />
      {label}
      <span
        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
          active
            ? "bg-accent-soft text-accent-ink"
            : "bg-background text-muted"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

interface QuoteOptionProps {
  option: QuoteOption;
  selected: boolean;
  onSelect: () => void;
}

function QuoteOption({ option, selected, onSelect }: QuoteOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex min-h-[4.75rem] w-full items-start gap-3 rounded-2xl border-2 p-3.5 text-left transition-colors ${
        selected
          ? "border-primary bg-accent-soft"
          : "border-line-strong bg-surface hover:border-primary hover:bg-background"
      }`}
    >
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${
          selected
            ? "bg-primary text-on-primary"
            : "bg-surface-soft text-foreground-soft"
        }`}
      >
        <CatalogIcon name={option.icon} className="size-5" />
      </span>

      <span className="min-w-0 flex-1">
        <span
          className={`block text-sm font-extrabold leading-snug ${
            selected ? "text-accent-ink" : "text-foreground"
          }`}
        >
          {option.name}
        </span>
        <span
          className={`mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold leading-5 ${
            selected ? "text-accent-ink" : "text-muted"
          }`}
        >
          <span>Desde {formatPriceFrom(option.priceFrom)}</span>
          <span className="inline-flex items-center gap-1">
            <Clock
              aria-hidden="true"
              className="size-3.5 shrink-0"
              strokeWidth={2.1}
            />
            {option.estimatedTime}
          </span>
        </span>
      </span>

      <span
        aria-hidden="true"
        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 ${
          selected
            ? "border-primary bg-primary text-on-primary"
            : "border-line-strong text-transparent"
        }`}
      >
        <Check className="size-3" strokeWidth={3} />
      </span>
    </button>
  );
}
