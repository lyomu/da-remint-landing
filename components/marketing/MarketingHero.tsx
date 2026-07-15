import type { ReactNode } from "react";
import { ActionLink } from "@/components/ActionLink";

type HeroAction = {
  href: string;
  label: string;
};

type MarketingHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
  visual: ReactNode;
  gridClassName: string;
  headingClassName?: string;
};

export function MarketingHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  visual,
  gridClassName,
  headingClassName = ""
}: MarketingHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className={`relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 ${gridClassName} lg:items-center lg:pb-28 lg:pt-24`}>
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-brand-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent-500" />
            {eyebrow}
          </span>
          <h1 className={`mt-7 max-w-4xl text-[44px] font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-7xl ${headingClassName}`}>
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/62">{description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ActionLink href={primaryAction.href} showArrow>{primaryAction.label}</ActionLink>
            <ActionLink href={secondaryAction.href} variant="secondary">{secondaryAction.label}</ActionLink>
          </div>
        </div>
        <div className="reveal" style={{ transitionDelay: ".1s" }}>
          {visual}
        </div>
      </div>
    </section>
  );
}
