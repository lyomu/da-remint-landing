import type { ReactNode } from "react";

type SectionIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  maxWidth?: "2xl" | "3xl";
  descriptionClassName?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  description,
  maxWidth = "3xl",
  descriptionClassName = "leading-relaxed"
}: SectionIntroProps) {
  return (
    <div className={`reveal mx-auto ${maxWidth === "2xl" ? "max-w-2xl" : "max-w-3xl"} text-center`}>
      <span className="text-sm font-bold uppercase tracking-wider text-brand-600">{eyebrow}</span>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h2>
      {description ? <p className={`mt-4 text-lg text-ink/60 ${descriptionClassName}`}>{description}</p> : null}
    </div>
  );
}
