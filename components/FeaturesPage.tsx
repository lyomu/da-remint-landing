import { ArrowIcon } from "@/components/icons/ArrowIcon";

const coreFeatures = [
  {
    title: "Fast transfers",
    eyebrow: "Speed",
    description:
      "Move money in seconds across supported corridors, with live status updates from the moment a transfer starts.",
    points: ["Near-instant delivery paths", "Live transfer status", "Saved recipients for repeat sends"]
  },
  {
    title: "Clear pricing",
    eyebrow: "Transparency",
    description:
      "Daremit keeps costs easy to understand with one flat platform fee and a clear total before confirmation.",
    points: ["Flat 0.5% platform fee", "No hidden rate markups", "Preview total cost before sending"]
  },
  {
    title: "Secure wallet",
    eyebrow: "Protection",
    description:
      "Every wallet, payment method, and transaction is designed around strong safeguards and continuous monitoring.",
    points: ["Bank-grade encryption", "Fraud monitoring", "Account verification controls"]
  },
  {
    title: "Flexible payouts",
    eyebrow: "Reach",
    description:
      "Recipients can receive funds through the method that works best in their country and daily routine.",
    points: ["Bank transfer", "Mobile money", "Digital wallet and agent pickup options"]
  },
  {
    title: "Better repeat sending",
    eyebrow: "Convenience",
    description:
      "Built-in recipient records and quick-send flows reduce the friction for families and frequent senders.",
    points: ["Favorite recipients", "Reusable transfer routes", "Simple mobile-first flow"]
  },
  {
    title: "Human support",
    eyebrow: "Care",
    description:
      "When a transfer matters, people need answers. Daremit keeps support close, responsive, and practical.",
    points: ["24/7 assistance", "Transfer troubleshooting", "Guided onboarding"]
  }
];

const workflowSteps = [
  "Create a secure wallet and verify once.",
  "Choose a saved recipient or add someone new.",
  "Review rate, fee, payout method, and delivery estimate.",
  "Send, track, and get confirmation when funds arrive."
];

const securityItems = [
  "Identity checks help keep accounts trusted.",
  "Sensitive data is protected with encrypted systems.",
  "Transaction activity is monitored for unusual patterns.",
  "Delivery records keep senders informed after every transfer."
];

const payoutModes = ["Bank account", "Mobile money", "Digital wallet", "Agent pickup"];

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FeatureGlyph({ label }: { label: string }) {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-sm font-extrabold text-white shadow-glow">
      {label}
    </span>
  );
}

export function FeaturesPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="absolute -top-28 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-brand-200/45 blur-[130px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 lg:pb-24 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/75 px-3.5 py-1.5 text-sm font-medium text-brand-700 shadow-sm backdrop-blur">
                <span className="inline-flex h-2 w-2 rounded-full bg-accent-500" />
                Built for everyday global money movement
              </div>
              <h1 className="mt-6 max-w-3xl text-[42px] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
                Every feature you need to
                <span className="block gradient-text animate-shimmer">send with confidence</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/60">
                Daremit combines speed, transparent pricing, flexible payout options, and protective wallet controls into one simple cross-border transfer experience.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="/#cta" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-4 font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand-700">
                  Start your transfer
                  <ArrowIcon />
                </a>
                <a href="#feature-grid" className="inline-flex items-center justify-center rounded-2xl border border-ink/10 bg-white px-7 py-4 font-semibold text-ink transition hover:border-brand-200 hover:bg-brand-50/50">
                  Explore features
                </a>
              </div>
            </div>

            <div className="reveal relative" style={{ transitionDelay: ".12s" }}>
              <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-brand-200/50 via-accent-200/30 to-transparent blur-2xl" />
              <div className="relative rounded-[28px] border border-ink/[0.06] bg-white p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink/50">Feature snapshot</p>
                  <span className="rounded-full bg-accent-500/10 px-2.5 py-1 text-xs font-medium text-accent-600">0.5% fee</span>
                </div>
                <div className="mt-6 grid gap-3">
                  {["Funds sent", "Recipient verified", "Payout route selected", "Delivery confirmed"].map((item, index) => (
                    <div key={item} className="flex items-center justify-between rounded-2xl border border-ink/[0.07] bg-brand-50/45 px-4 py-3">
                      <span className="flex items-center gap-3 text-sm font-semibold text-ink/75">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand-600 shadow-sm">
                          <CheckIcon />
                        </span>
                        {item}
                      </span>
                      <span className="text-xs font-semibold text-ink/35">0{index + 1}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-3xl bg-ink p-5 text-white">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-white/55">Estimated delivery</p>
                    <p className="text-sm font-semibold text-accent-400">Seconds</p>
                  </div>
                  <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-brand-400 to-accent-400" />
                  </div>
                  <p className="mt-4 text-sm text-white/55">Live tracking keeps both sender and recipient informed.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal mt-14 grid gap-4 rounded-3xl border border-ink/[0.06] bg-ink p-4 text-white shadow-card sm:grid-cols-3">
            <div className="p-5">
              <p className="text-3xl font-extrabold">20<span className="text-accent-400">+</span></p>
              <p className="mt-1 text-sm text-white/55">supported countries</p>
            </div>
            <div className="p-5">
              <p className="text-3xl font-extrabold">4</p>
              <p className="mt-1 text-sm text-white/55">common payout methods</p>
            </div>
            <div className="p-5">
              <p className="text-3xl font-extrabold">24/7</p>
              <p className="mt-1 text-sm text-white/55">support availability</p>
            </div>
          </div>
        </div>
      </section>

      <section id="feature-grid" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Core features</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Designed around the real transfer journey</h2>
          <p className="mt-4 text-lg text-ink/60">
            From setup to delivery confirmation, each part of Daremit is built to make global payments simpler to trust and easier to repeat.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {coreFeatures.map((feature, index) => (
            <article key={feature.title} className="reveal rounded-3xl border border-ink/[0.07] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card" style={{ transitionDelay: `${index * 0.04}s` }}>
              <div className="flex items-center justify-between gap-4">
                <FeatureGlyph label={`0${index + 1}`} />
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">{feature.eyebrow}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/60">{feature.description}</p>
              <ul className="mt-5 space-y-2.5 text-sm font-medium text-ink/65">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span className="text-accent-600">
                      <CheckIcon />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-ink/[0.06] bg-brand-50/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:py-28">
          <div className="reveal">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Workflow</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">A cleaner way to send again and again</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/60">
              Daremit is built for recurring support, family responsibilities, and urgent one-off transfers. The flow stays compact without hiding the details that matter.
            </p>
          </div>
          <div className="grid gap-3">
            {workflowSteps.map((step, index) => (
              <div key={step} className="reveal flex gap-4 rounded-3xl border border-ink/[0.07] bg-white p-5 shadow-sm" style={{ transitionDelay: `${index * 0.05}s` }}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-ink text-sm font-extrabold text-white">{index + 1}</span>
                <p className="pt-2 font-semibold text-ink/75">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div className="reveal rounded-[32px] bg-ink p-8 text-white shadow-card">
            <span className="text-sm font-bold uppercase tracking-wider text-accent-400">Security by design</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Protection that works quietly in the background</h2>
            <p className="mt-4 leading-relaxed text-white/60">
              A money movement product should feel simple on the surface and disciplined underneath. Daremit brings the controls into the platform so senders can focus on the people they support.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {securityItems.map((item, index) => (
              <div key={item} className="reveal rounded-3xl border border-ink/[0.07] bg-white p-6 shadow-sm" style={{ transitionDelay: `${index * 0.05}s` }}>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-500/10 text-accent-600">
                  <CheckIcon />
                </span>
                <p className="mt-4 font-semibold leading-relaxed text-ink/75">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/[0.06] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Payout flexibility</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Recipients get money where it is useful</h2>
            <p className="mt-4 text-lg text-ink/60">
              Different countries depend on different payment habits. Daremit keeps the payout experience adaptable while the sender manages everything from one wallet.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {payoutModes.map((mode, index) => (
              <div key={mode} className="reveal rounded-3xl border border-ink/[0.07] bg-brand-50/55 p-6 text-center transition hover:bg-white hover:shadow-card" style={{ transitionDelay: `${index * 0.05}s` }}>
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-600 shadow-sm">
                  <CheckIcon />
                </span>
                <h3 className="mt-4 font-bold">{mode}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 pt-20 lg:pt-28">
        <div className="reveal relative overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-7 py-14 text-center text-white shadow-glow sm:px-16 sm:py-20">
          <div className="absolute inset-0 grid-bg opacity-25" />
          <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full bg-accent-500/30 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Ready to move money with less guesswork?</h2>
            <p className="mt-4 text-lg text-white/70">
              Use Daremit to send, track, and support people across borders from one secure wallet.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="/#cta" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-semibold text-brand-700 transition-all hover:-translate-y-0.5 hover:bg-brand-50">
                Get started free
                <ArrowIcon />
              </a>
              <a href="/faqs" className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white/20">
                Read FAQs
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
