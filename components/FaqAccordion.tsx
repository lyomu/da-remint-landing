import { faqs } from "@/lib/faqs";

type FaqAccordionProps = {
  firstOpen?: boolean;
  compact?: boolean;
};

export function FaqAccordion({ firstOpen = false, compact = false }: FaqAccordionProps) {
  return (
    <div className={compact ? "space-y-3" : "divide-y divide-ink/[0.08] border-y border-ink/[0.08]"}>
      {faqs.map((faq, index) => (
        <details
          key={faq.question}
          open={firstOpen && index === 0}
          className={
            compact
              ? "reveal group rounded-2xl border border-ink/[0.08] bg-white p-5 transition [&[open]]:shadow-card"
              : "reveal group py-8"
          }
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-ink">
            <span className={compact ? "text-base" : "text-lg"}>{faq.question}</span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-brand-600 transition group-open:rotate-45">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <p className={compact ? "mt-3 text-ink/60" : "mt-4 max-w-3xl text-base leading-relaxed text-ink/60"}>
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
