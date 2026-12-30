"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Clock, Info } from "lucide-react";
import { siteContent } from "@/config/content";
import { categories, services } from "@/data/services";
import { getServiceById, getServicesByCategory } from "@/lib/catalog";
import { fillTemplate } from "@/lib/business";
import { formatPriceFrom } from "@/lib/format";
import { CatalogIcon } from "@/components/ui/CatalogIcon";
import { Container } from "@/components/ui/Container";
import { PartsBadge } from "@/components/ui/PartsBadge";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ServiceDetailDialog } from "@/components/sections/ServiceDetailDialog";
import type { CategoryId, Service } from "@/types/catalog";

const categoryCounts = categories.reduce<Record<CategoryId, number>>(
  (counts, category) => ({
    ...counts,
    [category.id]: getServicesByCategory(category.id).length,
  }),
  { hardware: 0, software: 0, consola: 0 },
);

export function ServicesCatalog() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("hardware");
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null,
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectedService = getServiceById(selectedServiceId);

  // Navegación con flechas, Inicio y Fin entre las pestañas del catálogo.
  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveCategory(categories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="servicios"
      className="scroll-mt-16 py-16 sm:py-20 lg:scroll-mt-20 lg:py-28"
    >
      <Container>
        <SectionIntro
          eyebrow={siteContent.services.eyebrow}
          title={siteContent.services.title}
          description={siteContent.services.description}
        />

        <div
          role="tablist"
          aria-label="Categorías de servicios"
          className="mt-8 inline-flex w-full rounded-2xl border border-line bg-surface-soft p-1.5 sm:mt-10 sm:w-auto"
        >
          {categories.map((category, index) => {
            const isActive = category.id === activeCategory;

            return (
              <button
                key={category.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveCategory(category.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-3 text-sm font-extrabold transition-colors sm:flex-none sm:px-5 ${
                  isActive
                    ? "bg-surface text-foreground shadow-card"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {category.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? "bg-accent-soft text-accent-ink"
                      : "bg-background text-muted"
                  }`}
                >
                  {categoryCounts[category.id]}
                </span>
              </button>
            );
          })}
        </div>

        {categories.map((category) => {
          const isActive = category.id === activeCategory;
          const categoryServices = services.filter(
            (service) => service.categoryId === category.id,
          );

          return (
            <div
              key={category.id}
              id={`panel-${category.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${category.id}`}
              hidden={!isActive}
              className="mt-6"
            >
              <p className="max-w-2xl text-sm leading-6 text-muted sm:text-[15px]">
                {category.description}{" "}
                <span className="font-bold text-foreground-soft">
                  {categoryServices.length}{" "}
                  {categoryServices.length === 1 ? "servicio" : "servicios"}.
                </span>
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {categoryServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onOpen={() => setSelectedServiceId(service.id)}
                  />
                ))}
              </div>
            </div>
          );
        })}

        <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3.5 text-sm leading-6 text-muted">
          <Info
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-primary"
            strokeWidth={2.2}
          />
          <span>{fillTemplate(siteContent.services.priceNotice)}</span>
        </p>
      </Container>

      <ServiceDetailDialog
        service={selectedService ?? null}
        onClose={() => setSelectedServiceId(null)}
      />
    </section>
  );
}

interface ServiceCardProps {
  service: Service;
  onOpen: () => void;
}

function ServiceCard({ service, onOpen }: ServiceCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-5 shadow-[0_1px_0_0_var(--line)] transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-ink transition-colors group-hover:bg-primary group-hover:text-on-primary">
          <CatalogIcon name={service.icon} className="size-6" />
        </span>
        <PartsBadge partsExtra={service.partsExtra} />
      </div>

      <h3 className="mt-5 text-pretty text-xl font-extrabold leading-snug tracking-[-0.025em] text-foreground">
        {service.name}
      </h3>
      <p className="mt-2 text-pretty text-[15px] leading-6 text-muted">
        {service.shortDescription}
      </p>

      <div className="mt-auto pt-6">
        <div className="border-t border-line pt-4">
          <p className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
              Desde
            </span>
            <span className="text-2xl font-extrabold tracking-[-0.03em] text-foreground">
              {formatPriceFrom(service.priceFrom)}
            </span>
          </p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
              <Clock
                aria-hidden="true"
                className="size-4 shrink-0"
                strokeWidth={2.1}
              />
              {service.estimatedTime}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-extrabold text-primary">
              Ver detalle
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2.4}
              />
            </span>
          </div>
        </div>
      </div>

      {/* Botón superpuesto: hace toda la tarjeta clicable sin anidar interactivos. */}
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Ver detalle de ${service.name}`}
        onClick={onOpen}
        className="absolute inset-0 rounded-[1.75rem]"
      />
    </article>
  );
}
