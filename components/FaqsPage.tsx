import { FaqAccordion } from "@/components/FaqAccordion";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { PartnerStrip } from "@/components/PartnerStrip";

export function FaqsPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 grid-bg opacity-70 pointer-events-none" />
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-100/50 blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 lg:pb-28 lg:pt-28">
          <div className="reveal max-w-5xl">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">FAQs</span>
            <h1 className="mt-5 text-[44px] font-extrabold leading-[1.05] tracking-tight text-brand-600 sm:text-6xl lg:text-7xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-7 max-w-4xl text-lg leading-relaxed text-ink/55">
              Find quick answers about using Daremit, including account setup, transaction times, fees, security, supported payment methods, and customer support.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20 lg:pb-28">
        <div className="reveal text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Frequently asked questions</h2>
        </div>
        <div className="mt-12">
          <FaqAccordion firstOpen />
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-brand-950 to-ink opacity-95" />
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center lg:py-28">
          <div className="reveal">
            <span className="text-sm font-bold uppercase tracking-wider text-accent-400">Get started</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">Send money with confidence today</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Join customers who trust Daremit for fast, secure, and affordable transfers to family, friends, and businesses.
            </p>
            <a href="/#cta" className="mt-9 inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-4 font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand-700">
              Start your transfer now
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <PartnerStrip />
    </main>
  );
}
