import { partnerLogos } from "@/lib/partners";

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
        <div className={`grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-8 ${compact ? "mt-12" : "mt-14"}`}>
          {partnerLogos.map((partner, index) => (
            <img
              key={partner.alt}
              src={partner.src}
              alt={partner.alt}
              className={`reveal mx-auto w-auto object-contain grayscale transition duration-300 hover:grayscale-0 ${compact ? "max-h-9" : "max-h-10"}`}
              style={{ transitionDelay: `${index * 0.04}s` }}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
