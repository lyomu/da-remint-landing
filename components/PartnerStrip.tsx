import { PartnerLogoSlider } from "@/components/PartnerLogoSlider";

type PartnerStripProps = {
  eyebrow?: string;
  title?: string;
  compact?: boolean;
};

export function PartnerStrip({ eyebrow, title = "Our partners", compact = false }: PartnerStripProps) {
  return (
    <section className="border-y border-ink/[0.06] bg-white">
      <div className={`mx-auto max-w-7xl px-5 ${compact ? "py-16" : "py-20"}`}>
        <div className="reveal flex flex-col gap-3 text-center">
          {eyebrow ? <span className="text-sm font-bold uppercase tracking-wider text-brand-600">{eyebrow}</span> : null}
          <h2 className="text-3xl font-extrabold tracking-tight text-ink">{title}</h2>
        </div>
        <PartnerLogoSlider compact={compact} className={compact ? "mt-4" : "mt-6"} />
      </div>
    </section>
  );
}
