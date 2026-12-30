type IntroTone = "light" | "dark";

const toneStyles: Record<
  IntroTone,
  { eyebrow: string; title: string; description: string }
> = {
  light: {
    eyebrow: "text-primary",
    title: "text-foreground",
    description: "text-muted",
  },
  dark: {
    eyebrow: "text-accent-bright",
    title: "text-on-dark",
    description: "text-on-dark-muted",
  },
};

interface SectionIntroProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: IntroTone;
  align?: "left" | "center";
  className?: string;
}

/** Encabezado reutilizable para las secciones de la página. */
export function SectionIntro({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className = "",
}: SectionIntroProps) {
  const styles = toneStyles[tone];

  return (
    <div
      className={`${
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"
      } ${className}`}
    >
      <p
        className={`font-mono text-xs font-bold uppercase tracking-[0.2em] ${styles.eyebrow}`}
      >
        <span aria-hidden="true">{"// "}</span>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-balance text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.04] ${styles.title}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-pretty text-base leading-7 sm:text-lg ${styles.description}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
