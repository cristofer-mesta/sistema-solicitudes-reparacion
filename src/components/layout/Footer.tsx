import { MapPin } from "lucide-react";
import { businessConfig } from "@/config/business";
import { siteContent } from "@/config/content";
import { fillTemplate, getZoneSummary } from "@/lib/business";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";

const footerNav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#paquetes", label: "Paquetes" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#preguntas", label: "Preguntas frecuentes" },
  { href: "#cotizar", label: "Cotizar" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { footer } = siteContent;
  const isProvisional = businessConfig.isProvisionalName;

  return (
    <footer className="bg-dark text-on-dark">
      <Container className="pb-28 pt-14 sm:pt-16 lg:pb-12 lg:pt-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr] lg:gap-12">
          <div>
            <BrandLogo tone="dark" />
            <p className="mt-5 max-w-sm text-sm leading-6 text-on-dark-muted">
              {fillTemplate(footer.description)}
            </p>
            {isProvisional ? (
              <p className="mt-4 inline-flex items-center rounded-full border border-on-dark/20 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-on-dark-muted">
                {footer.provisionalLabel}
              </p>
            ) : null}
          </div>

          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent-bright">
              {footer.navTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-semibold md:grid-cols-1">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-md text-on-dark-muted transition-colors hover:text-on-dark"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent-bright">
              {footer.zoneTitle}
            </h2>
            <p className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-on-dark">
              <MapPin
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-accent-bright"
                strokeWidth={2.2}
              />
              <span>{getZoneSummary()}</span>
            </p>
            <p className="mt-3 text-sm leading-6 text-on-dark-muted">
              {footer.zoneNote}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-on-dark/15 pt-6 text-xs leading-5 text-on-dark-muted sm:flex-row sm:items-center sm:justify-between lg:mt-14">
          <p>
            © {year} {businessConfig.name}.
            {isProvisional ? ` ${footer.provisionalLabel}.` : ""}
          </p>
          <p>{fillTemplate(footer.priceNote)}</p>
        </div>
      </Container>
    </footer>
  );
}
