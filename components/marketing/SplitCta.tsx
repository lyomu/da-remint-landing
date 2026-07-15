import { ActionLink } from "@/components/ActionLink";

type SplitCtaProps = {
  eyebrow: string;
  title: string;
  description: string;
  action: { href: string; label: string };
  variant?: "ink" | "brand";
};

export function SplitCta({ eyebrow, title, description, action, variant = "ink" }: SplitCtaProps) {
  const isBrand = variant === "brand";

  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 lg:pb-28">
      <div className={`reveal overflow-hidden rounded-[32px] px-7 py-14 text-white sm:px-12 lg:px-16 ${isBrand ? "bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 shadow-glow" : "bg-ink shadow-card"}`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className={`text-sm font-bold uppercase tracking-wider ${isBrand ? "text-brand-100" : "text-accent-400"}`}>{eyebrow}</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
            <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${isBrand ? "text-white/72" : "text-white/62"}`}>{description}</p>
          </div>
          <ActionLink href={action.href} variant={isBrand ? "light" : "primary"} showArrow>{action.label}</ActionLink>
        </div>
      </div>
    </section>
  );
}
