import { BadgeCheck, MessageCircle, Package } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteContent, type HowItWorksIcon } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";

const stepIcons: Record<HowItWorksIcon, LucideIcon> = {
  chat: MessageCircle,
  dropoff: Package,
  confirm: BadgeCheck,
};

export function HowItWorks() {
  const { howItWorks } = siteContent;

  return (
    <section
      id="como-funciona"
      className="scroll-mt-16 py-16 sm:py-20 lg:scroll-mt-20 lg:py-28"
    >
      <Container>
        <SectionIntro
          align="center"
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          description={howItWorks.description}
        />

        <div className="relative mt-10 sm:mt-12">
          <div
            aria-hidden="true"
            className="absolute left-[16.6%] right-[16.6%] top-14 hidden border-t border-dashed border-line-strong lg:block"
          />
          <ol className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {howItWorks.steps.map((step, index) => {
              const Icon = stepIcons[step.icon];
              const number = String(index + 1).padStart(2, "0");

              return (
                <li
                  key={`${number}-${step.title}`}
                  className="relative flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-6 shadow-[0_1px_0_0_var(--line)] sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-on-primary shadow-card">
                      <Icon
                        aria-hidden="true"
                        className="size-6"
                        strokeWidth={1.9}
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-4xl font-extrabold leading-none tracking-[-0.06em] text-line-strong sm:text-5xl"
                    >
                      {number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold tracking-[-0.025em] text-foreground sm:text-2xl">
                    <span className="sr-only">Paso {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-pretty text-[15px] leading-7 text-muted">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
