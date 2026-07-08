import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { PartnerStrip } from "@/components/PartnerStrip";

const businessCards = [
  {
    number: "01",
    title: "Becoming a Cash Pickup Point",
    description:
      "Increase your business's visibility and income by becoming an official Daremit cash pickup location."
  },
  {
    number: "02",
    title: "Why Partner with Us",
    description:
      "Partnering with Daremit brings more customers to your door and adds an additional revenue stream through commissions."
  }
];

const agentCards = [
  {
    number: "01",
    title: "Registering as an Agent",
    description:
      "Becoming a Daremit agent is easy. Sign up today and start processing transactions right away. We provide everything you need to get started."
  },
  {
    number: "02",
    title: "Earn More",
    description:
      "The more transactions you handle, the higher your earnings. Our transparent commission structure lets you see your potential."
  }
];

const partnerBenefits = [
  "Add commission revenue to your business",
  "Bring more remittance customers into your location",
  "Offer trusted cash payout services locally",
  "Support customer onboarding and transactions"
];

const operatingFlow = [
  "Apply as a business partner",
  "Complete onboarding and verification",
  "Receive tools for payouts and customer support",
  "Serve customers and track commissions"
];

function PartnerConsole() {
  return (
    <div className="relative mx-auto max-w-lg">
      <div className="absolute inset-0 translate-y-7 rounded-[38px] bg-brand-100/80 blur-2xl" />
      <div className="relative overflow-hidden rounded-[32px] border border-ink/[0.08] bg-white p-5 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink/40">Agent dashboard</p>
            <p className="mt-1 text-2xl font-extrabold text-ink">Cash payout desk</p>
          </div>
          <span className="rounded-full bg-brand-600 px-3 py-1 text-sm font-bold text-white">Live</span>
        </div>

        <div className="mt-6 rounded-[26px] bg-ink p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/50">Today&apos;s payout volume</p>
              <p className="mt-2 text-4xl font-extrabold">$12.8k</p>
            </div>
            <div className="grid h-16 w-16 place-items-center rounded-3xl bg-white/10 text-brand-200">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16v10H4z M7 11h.01M17 11h.01M12 14a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-brand-400 to-accent-400" />
          </div>
          <p className="mt-4 text-sm text-white/55">Track processed transfers, payout status, and commission activity in one place.</p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {["Customer verified", "Payout approved", "Commission logged", "Receipt issued"].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl border border-ink/[0.06] bg-brand-50/55 px-4 py-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand-600 shadow-sm">
                <CheckIcon />
              </span>
              <span className="text-sm font-semibold text-ink/70">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NumberedCard({
  number,
  title,
  description,
  delay
}: {
  number: string;
  title: string;
  description: string;
  delay: string;
}) {
  return (
    <article className="reveal rounded-[30px] border border-ink/[0.07] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-card" style={{ transitionDelay: delay }}>
      <span className="grid h-12 w-12 place-items-center rounded-full border border-brand-200 bg-brand-50 text-sm font-extrabold text-brand-700">
        {number}
      </span>
      <h3 className="mt-7 text-xl font-bold text-ink">{title}</h3>
      <p className="mt-4 leading-relaxed text-ink/58">{description}</p>
    </article>
  );
}

export function BusinessPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1fr_.95fr] lg:items-center lg:pb-28 lg:pt-24">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-brand-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-accent-500" />
              Business network
            </span>
            <h1 className="mt-7 max-w-4xl text-[44px] font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              For
              <span className="block gradient-text animate-shimmer">Businesses</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/62">
              Partner with Daremit as a Cash Pickup Point or Authorized Agent to offer remittance services, increase foot traffic, and earn commissions. Expand your business by providing secure cash payouts and handling transactions in your community.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-4 font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand-700">
                Become a partner
                <ArrowIcon />
              </a>
              <a href="#agents" className="inline-flex items-center justify-center rounded-2xl border border-ink/10 bg-white px-7 py-4 font-semibold text-ink transition hover:border-brand-200 hover:bg-brand-50/50">
                Explore agent model
              </a>
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: ".1s" }}>
            <PartnerConsole />
          </div>
        </div>
      </section>

      <section className="border-y border-ink/[0.06] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
          <div className="grid gap-4 md:grid-cols-4">
            {partnerBenefits.map((benefit, index) => (
              <div key={benefit} className="reveal flex items-center gap-3 rounded-2xl border border-ink/[0.07] bg-brand-50/45 px-5 py-4" style={{ transitionDelay: `${index * 0.04}s` }}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-600 shadow-sm">
                  <CheckIcon />
                </span>
                <span className="font-semibold text-ink/72">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:py-28">
        <div className="reveal rounded-[32px] bg-ink p-7 text-white shadow-card">
          <span className="text-sm font-bold uppercase tracking-wider text-accent-400">Partner model</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Turn your location into a trusted payout point.</h2>
          <div className="mt-7 grid gap-3">
            {operatingFlow.map((step, index) => (
              <div key={step} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-sm font-extrabold text-brand-700">{index + 1}</span>
                <span className="text-sm font-semibold text-white/78">{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal" style={{ transitionDelay: ".08s" }}>
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Built for local businesses</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Join the network that connects customers to cross-border money movement.</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/60">
            <p>
              At Daremit, businesses can join our network by becoming Cash Pickup Points or Authorized Agents. As a Cash Pickup Point, your business will provide local cash payout services for international remittances, attracting new customers and boosting revenue.
            </p>
            <p>
              For those looking to expand further, becoming an Authorized Agent allows you to manage cash payouts, customer onboarding, and transactions while earning commissions on each processed transfer. Join Daremit and grow your business by offering trusted remittance services to your community.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/[0.06] bg-brand-50/45">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
          <div className="reveal mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">For businesses</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">A practical way to grow service revenue</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/60">
              Daremit helps local businesses add secure remittance services without turning their operations upside down.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {businessCards.map((card, index) => (
              <NumberedCard key={card.title} {...card} delay={`${index * 0.06}s`} />
            ))}
          </div>
        </div>
      </section>

      <section id="agents" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">For agents</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Serve your community and earn more</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/60">
            Become a Daremit Authorized Agent and provide secure remittance services in your community. Handle cash payouts and customer transactions while earning commissions on every transfer.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {agentCards.map((card, index) => (
            <NumberedCard key={card.title} {...card} delay={`${index * 0.06}s`} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:pb-28">
        <div className="reveal overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-7 py-14 text-white shadow-glow sm:px-12 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-brand-100">Grow with Daremit</span>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">Add trusted remittance services to your business.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/72">
                Talk to us about becoming a Cash Pickup Point or Authorized Agent in your community.
              </p>
            </div>
            <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-semibold text-brand-700 transition-all hover:-translate-y-0.5 hover:bg-brand-50">
              Contact us
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <PartnerStrip eyebrow="Partnered with trusted providers" compact />
    </main>
  );
}
