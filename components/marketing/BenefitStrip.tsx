import { CheckIcon } from "@/components/icons/CheckIcon";

export function BenefitStrip({ items }: { items: readonly string[] }) {
  return (
    <section className="border-y border-ink/[0.06] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
        <div className="grid gap-4 md:grid-cols-4">
          {items.map((item, index) => (
            <div key={item} className="reveal flex items-center gap-3 rounded-2xl border border-ink/[0.07] bg-brand-50/45 px-5 py-4" style={{ transitionDelay: `${index * 0.04}s` }}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-600 shadow-sm">
                <CheckIcon />
              </span>
              <span className="font-semibold text-ink/72">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
