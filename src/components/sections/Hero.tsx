import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock,
  MapPin,
  MessageCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { businessConfig } from "@/config/business";
import {
  siteContent,
  type HeroHighlightIcon,
} from "@/config/content";
import { equipmentTypes } from "@/data/services";
import { getEquipmentById, getServiceById } from "@/lib/catalog";
import { fillTemplate } from "@/lib/business";
import { formatPriceFrom } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { CatalogIcon, equipmentIcons } from "@/components/ui/CatalogIcon";
import { Container } from "@/components/ui/Container";

const highlightIcons: Record<HeroHighlightIcon, LucideIcon> = {
  confirmed: BadgeCheck,
  location: MapPin,
  whatsapp: MessageCircle,
};

export function Hero() {
  const { hero } = siteContent;

  return (
    <section
      id="inicio"
      className="relative scroll-mt-16 overflow-hidden lg:scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-20 opacity-70"
      />
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute -right-48 -top-24 -z-10 size-[36rem] rounded-full opacity-90"
      />

      <Container className="grid items-center gap-12 pb-12 pt-9 sm:pb-16 sm:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:pb-20 lg:pt-20">
        <div>
          <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-muted sm:text-[11px]">
            <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            {hero.eyebrow}
            <span aria-hidden="true" className="text-line-strong">
              /
            </span>
            {businessConfig.zone.name}
          </p>

          <h1 className="mt-6 text-balance text-[2.65rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-foreground sm:text-6xl lg:text-[4.15rem] xl:text-[4.55rem]">
            {hero.title}{" "}
            <span className="text-primary">{hero.titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {fillTemplate(hero.descriptionLead)}{" "}
            <strong className="font-bold text-foreground">
              {fillTemplate(hero.descriptionHighlight)}
            </strong>{" "}
            {fillTemplate(hero.descriptionTail)}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="#cotizar" size="lg" className="w-full sm:w-auto">
              {hero.primaryCta}
              <ArrowUpRight
                aria-hidden="true"
                className="size-[18px]"
                strokeWidth={2.4}
              />
            </ButtonLink>
            <ButtonLink
              href="#servicios"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {hero.secondaryCta}
              <ArrowDown
                aria-hidden="true"
                className="size-[18px]"
                strokeWidth={2.3}
              />
            </ButtonLink>
          </div>
        </div>

        <HeroTicket />
      </Container>

      <Container className="pb-10 sm:pb-14">
        <ul className="grid gap-1.5 rounded-[1.75rem] border border-line bg-surface/75 p-2.5 backdrop-blur-sm sm:grid-cols-3 sm:gap-0 sm:p-2">
          {hero.highlights.map((item, index) => {
            const Icon = highlightIcons[item.icon];
            const text = fillTemplate(item.text);

            return (
              <li
                key={`${index}-${item.text}`}
                className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 sm:justify-center ${
                  index > 0 ? "sm:border-l sm:border-line" : ""
                }`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                  <Icon
                    aria-hidden="true"
                    className="size-[18px]"
                    strokeWidth={2.1}
                  />
                </span>
                <span className="text-sm font-bold leading-5 text-foreground-soft">
                  {text}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** Tarjeta tipo orden de servicio que acompaña al hero en escritorio. */
function HeroTicket() {
  const { ticket } = siteContent.hero;
  const diagnostic = ticket.featuredServiceId
    ? getServiceById(ticket.featuredServiceId)
    : undefined;

  return (
    <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -right-3 -top-4 h-full w-full rotate-2 rounded-[2.25rem] border border-accent-ink/10 bg-accent-soft sm:-right-5 sm:-top-5"
      />

      <div className="relative rounded-[2rem] bg-dark p-5 text-on-dark shadow-float sm:p-7">
        <div className="flex items-center justify-between gap-3 border-b border-on-dark/15 pb-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-on-dark-muted sm:text-xs">
            {ticket.eyebrow}
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-dark-soft px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-accent-bright sm:text-[11px]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-accent-bright"
            />
            {ticket.status}
          </span>
        </div>

        <p className="mt-5 text-2xl font-extrabold tracking-[-0.03em] sm:text-[1.7rem]">
          {ticket.titleLead}
          <br />
          <span className="text-on-dark-muted">{ticket.titleAccent}</span>
        </p>

        <ul className="mt-5 space-y-2.5">
          {ticket.rows.map((row) => {
            const equipment = equipmentTypes.find(
              (item) => item.id === row.equipment,
            );
            const Icon = equipmentIcons[row.equipment];

            return (
              <li
                key={row.equipment}
                className="flex items-center gap-3.5 rounded-2xl border border-on-dark/10 bg-dark-soft/70 p-3.5"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-on-dark/10 text-accent-bright">
                  <Icon
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.9}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold text-on-dark sm:text-base">
                    {equipment?.label ?? getEquipmentById(row.equipment).label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-5 text-on-dark-muted sm:text-[13px]">
                    {row.detail}
                  </span>
                </span>
                <Check
                  aria-hidden="true"
                  className="size-5 shrink-0 text-accent-bright"
                  strokeWidth={2.4}
                />
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-dashed border-on-dark/20 pt-4">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-on-dark-muted">
            <Clock
              aria-hidden="true"
              className="size-4 text-accent-bright"
              strokeWidth={2.1}
            />
            {ticket.footerLeft}
          </span>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent-bright">
            {ticket.footerRight}
          </span>
        </div>
      </div>

      {diagnostic ? (
        <div className="relative -mt-4 ml-auto w-[92%] max-w-[19rem] rounded-2xl border border-line bg-surface p-4 text-foreground shadow-card sm:-mt-5 sm:w-[78%]">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-ink">
              <CatalogIcon name={diagnostic.icon} className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                {ticket.featuredLabel}
              </p>
              <p className="mt-1 text-sm font-extrabold leading-snug">
                {diagnostic.name}
              </p>
              <p className="mt-1 text-sm font-extrabold text-primary">
                Desde {formatPriceFrom(diagnostic.priceFrom)}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
