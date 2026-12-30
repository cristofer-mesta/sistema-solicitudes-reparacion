import { Info } from "lucide-react";
import { siteContent } from "@/config/content";
import { packages } from "@/data/services";
import { fillTemplate } from "@/lib/business";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { PackageCard } from "@/components/sections/PackageCard";

export function PackagesSection() {
  const { packages: packagesContent } = siteContent;

  return (
    <section
      id="paquetes"
      className="scroll-mt-16 bg-dark py-16 text-on-dark sm:py-20 lg:scroll-mt-20 lg:py-28"
    >
      <Container>
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionIntro
            tone="dark"
            eyebrow={packagesContent.eyebrow}
            title={packagesContent.title}
            description={fillTemplate(packagesContent.description)}
          />

          <p className="flex max-w-sm items-start gap-3 rounded-2xl border border-on-dark/15 bg-dark-soft px-4 py-3.5 text-xs leading-5 text-on-dark-muted">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-accent-bright"
              strokeWidth={2.2}
            />
            <span>{packagesContent.note}</span>
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:gap-5">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </Container>
    </section>
  );
}
