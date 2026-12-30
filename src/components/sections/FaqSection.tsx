import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { siteContent } from "@/config/content";
import { fillTemplate } from "@/lib/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";

const { faq } = siteContent;

const whatsappUrl = buildWhatsAppUrl(
  fillTemplate(faq.whatsapp.message),
);

export function FaqSection() {
  return (
    <section
      id="preguntas"
      className="scroll-mt-16 border-t border-line/80 py-16 sm:py-20 lg:scroll-mt-20 lg:py-28"
    >
      <Container className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <SectionIntro
            eyebrow={faq.eyebrow}
            title={faq.title}
            description={faq.description}
          />
        </div>

        <div>
          <div className="space-y-3">
            {faq.items.map((item, index) => (
              <details
                key={item.question}
                name="faq"
                open={index === 0}
                className="group rounded-2xl border border-line bg-surface px-5 shadow-[0_1px_0_0_var(--line)] open:border-line-strong sm:px-6"
              >
                <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 text-left text-base font-extrabold leading-snug tracking-[-0.015em] text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>
                    <span
                      aria-hidden="true"
                      className="mr-2.5 font-mono text-xs font-bold tracking-normal text-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {fillTemplate(item.question)}
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-soft text-foreground transition-colors group-open:bg-primary group-open:text-on-primary">
                    <Plus
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 group-open:rotate-45"
                      strokeWidth={2.5}
                    />
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 pr-2 text-sm leading-7 text-muted sm:pr-10 sm:text-[15px]">
                  {fillTemplate(item.answer)}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-4 rounded-[1.75rem] border border-line bg-surface p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
                <MessageCircle
                  aria-hidden="true"
                  className="size-5"
                  strokeWidth={2}
                />
              </span>
              <div>
                <p className="text-base font-extrabold tracking-[-0.015em] text-foreground">
                  {faq.whatsapp.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {faq.whatsapp.description}
                </p>
              </div>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({
                variant: "secondary",
                className: "w-full shrink-0 sm:w-auto",
              })}
            >
              {faq.whatsapp.cta}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4"
                strokeWidth={2.4}
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
