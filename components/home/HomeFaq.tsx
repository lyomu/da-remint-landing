import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";

export function HomeFaq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20 lg:py-28">
      <div className="reveal text-center">
        <span className="text-sm font-bold uppercase tracking-wider text-brand-600">FAQs</span>
        <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Questions, answered</h2>
      </div>
      <div className="mt-12">
        <FaqAccordion compact firstOpen />
        <div className="reveal mt-8 text-center">
          <Link href="/faqs" className="inline-flex items-center justify-center rounded-2xl border border-ink/10 bg-white px-6 py-3 font-semibold text-brand-700 transition hover:border-brand-200 hover:bg-brand-50/50">View all FAQs</Link>
        </div>
      </div>
    </section>
  );
}
