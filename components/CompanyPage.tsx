import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { PartnerStrip } from "@/components/PartnerStrip";

const whatWeDo = [
  {
    title: "Global Money Transfer",
    description:
      "Daremit makes it possible to send money to loved ones, friends, and businesses around the world with just a few clicks. Our platform supports mobile money, bank transfers, wallets, and agent pickups across multiple countries."
  },
  {
    title: "How Daremit Works",
    description:
      "Using Daremit is straightforward. Register on our website or mobile app, choose your recipient, and enter the amount you wish to send. We take care of the rest so your money arrives safely and quickly."
  },
  {
    title: "Security & Data Protection",
    description:
      "Your security is our top priority. We use modern safeguards to protect personal and financial information, and we build our processes around trusted compliance practices."
  }
];

const sellingPoints = [
  {
    title: "Low Fees and Great Rates",
    description:
      "We know that every penny counts, so we keep fees competitive and make exchange details easy to understand before you send."
  },
  {
    title: "Quick and Easy",
    description:
      "With Daremit, sending money is as simple as it gets. Most transactions are completed within minutes."
  },
  {
    title: "Multiple Options",
    description:
      "Choose how you want to send and receive money through mobile money, bank transfers, wallets, or agent pickups."
  }
];

const valueServices = [
  {
    title: "Become an Agent or Business Partner",
    description:
      "Grow your business and earn extra income by joining our network of agents and business partners."
  },
  {
    title: "Exclusive Offers",
    description:
      "We keep an eye out for special promotions that can help customers save even more on transfers."
  },
  {
    title: "Enhanced Customer Support",
    description:
      "Enjoy dedicated assistance from our team to help you navigate the remittance process easily."
  }
];

const values = ["Simple access", "Secure transfers", "Human support", "Global reach"];

function CompanyVisual() {
  return (
    <div className="relative mx-auto max-w-lg">
      <div className="absolute inset-0 translate-y-7 rounded-[38px] bg-brand-100/80 blur-2xl" />
      <div className="relative overflow-hidden rounded-[32px] border border-ink/[0.08] bg-white p-5 shadow-card">
        <div className="rounded-[28px] bg-ink p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/50">Daremit network</p>
              <p className="mt-1 text-2xl font-extrabold">Connected network</p>
            </div>
            <span className="rounded-full bg-accent-500/15 px-3 py-1 text-sm font-bold text-accent-300">20+ countries</span>
          </div>
          <div className="mt-7 grid grid-cols-3 gap-3">
            {["Send", "Receive", "Support"].map((label) => (
              <div key={label} className="rounded-2xl bg-white/10 p-4 text-center">
                <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-white">
                  <CheckIcon />
                </span>
                <p className="mt-3 text-sm font-semibold text-white/75">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          {["Transparent fees", "Flexible payout routes", "Compliance-focused processes"].map((item) => (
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

function WorldMapPanel() {
  const points = [
    "left-[19%] top-[45%]",
    "left-[37%] top-[36%]",
    "left-[51%] top-[53%]",
    "left-[63%] top-[42%]",
    "left-[78%] top-[51%]"
  ];

  return (
    <div className="relative overflow-hidden rounded-[32px] bg-brand-600 p-8 text-white shadow-glow lg:p-10">
      <div className="absolute inset-0 hero-grid opacity-25" />
      <div className="relative grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <span className="text-sm font-bold uppercase tracking-wider text-brand-100">Our vision and mission</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Break down the barriers between you and your money.</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/78">
            We&apos;re on a mission to create a world where sending money is as easy as sending a message. Every day, we work to improve our platform and better serve the people who depend on it.
          </p>
        </div>
        <div className="relative min-h-[260px] rounded-[28px] border border-white/15 bg-white/10 p-6">
          <div className="absolute left-[9%] right-[8%] top-1/2 h-px -translate-y-1/2 bg-white/25" />
          <div className="absolute left-[24%] right-[20%] top-[35%] h-px rotate-12 bg-accent-300/70" />
          <div className="absolute left-[24%] right-[15%] top-[62%] h-px -rotate-12 bg-accent-300/70" />
          {points.map((point, index) => (
            <span key={point} className={`absolute ${point} grid h-11 w-11 place-items-center rounded-full bg-white text-sm font-extrabold text-brand-700 shadow-card`}>
              {index + 1}
            </span>
          ))}
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-ink/65 p-4">
            <p className="text-sm font-semibold text-white/75">Connected corridors, practical payout options, and support that stays close.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompanyPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:pb-28 lg:pt-24">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-brand-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-accent-500" />
              About Daremit
            </span>
            <h1 className="mt-7 max-w-4xl text-[44px] font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Who We
              <span className="block gradient-text animate-shimmer">Are</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/62">
              Discover the story behind Daremit. We are a dedicated team of professionals passionate about simplifying global money transfers and making a difference in financial technology.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#mission" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-4 font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand-700">
                Explore our mission
                <ArrowIcon />
              </a>
              <a href="/contact" className="inline-flex items-center justify-center rounded-2xl border border-ink/10 bg-white px-7 py-4 font-semibold text-ink transition hover:border-brand-200 hover:bg-brand-50/50">
                Talk to us
              </a>
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: ".1s" }}>
            <CompanyVisual />
          </div>
        </div>
      </section>

      <section className="border-y border-ink/[0.06] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
          <div className="grid gap-4 md:grid-cols-4">
            {values.map((value, index) => (
              <div key={value} className="reveal flex items-center gap-3 rounded-2xl border border-ink/[0.07] bg-brand-50/45 px-5 py-4" style={{ transitionDelay: `${index * 0.04}s` }}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-600 shadow-sm">
                  <CheckIcon />
                </span>
                <span className="font-semibold text-ink/72">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:py-28">
        <div className="reveal overflow-hidden rounded-[32px] bg-brand-50 p-7 shadow-sm">
          <div className="rounded-[28px] bg-white p-7 shadow-card">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Introduction</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">Daremit exists to make cross-border money movement feel simple.</h2>
            <div className="mt-6 space-y-3">
              {["Fast service", "Secure experience", "Easy to use"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-brand-50 px-4 py-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand-600 shadow-sm">
                    <CheckIcon />
                  </span>
                  <span className="text-sm font-semibold text-ink/72">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="reveal" style={{ transitionDelay: ".08s" }}>
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Introduction to Daremit</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Your reliable partner in global money transfers.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/60">
            Welcome to Daremit, your reliable partner in global money transfers. Born out of a desire to simplify how people connect financially across borders, Daremit is dedicated to offering a service that&apos;s fast, secure, and easy to use. We&apos;re here to make sure that no matter where you are, you can send and receive money without a hitch.
          </p>
        </div>
      </section>

      <section id="mission" className="mx-auto max-w-7xl px-5 pb-20 lg:pb-28">
        <WorldMapPanel />
      </section>

      <section className="border-y border-ink/[0.06] bg-brand-50/45">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
          <div className="reveal mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">What we do</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Moving money with clarity, reach, and care</h2>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {whatWeDo.map((item, index) => (
              <article key={item.title} className="reveal rounded-[30px] border border-ink/[0.07] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-card" style={{ transitionDelay: `${index * 0.05}s` }}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-glow">
                  <CheckIcon />
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/58">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Why choose Daremit</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">A practical platform with extra support around it</h2>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_.8fr_1fr]">
          <div className="space-y-5">
            <h3 className="text-xl font-extrabold text-ink">Unique Selling Points</h3>
            {sellingPoints.map((item, index) => (
              <div key={item.title} className="reveal rounded-3xl border border-ink/[0.07] bg-white p-6 shadow-sm" style={{ transitionDelay: `${index * 0.04}s` }}>
                <h4 className="font-bold text-brand-600">{item.title}</h4>
                <p className="mt-2 leading-relaxed text-ink/58">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="reveal rounded-[32px] bg-ink p-5 text-white shadow-card" style={{ transitionDelay: ".08s" }}>
            <div className="rounded-[28px] bg-white p-5 text-ink">
              <p className="text-sm font-semibold text-ink/40">Generate Quote</p>
              <div className="mt-5 rounded-2xl bg-brand-50 p-4">
                <p className="text-sm text-ink/50">Amount you send</p>
                <p className="mt-1 text-2xl font-extrabold">$1,000.00</p>
              </div>
              <div className="mt-4 space-y-3 text-sm font-semibold text-ink/65">
                <p className="flex justify-between"><span>Total charges</span><span>$50.00</span></p>
                <p className="flex justify-between"><span>Total converted</span><span>$950.00</span></p>
                <p className="flex justify-between"><span>Exchange rate</span><span>Varies</span></p>
              </div>
              <button className="mt-6 w-full rounded-2xl bg-brand-600 px-5 py-3 font-bold text-white shadow-glow">Proceed</button>
            </div>
          </div>
          <div className="space-y-5">
            <h3 className="text-xl font-extrabold text-ink">Value-Added Services</h3>
            {valueServices.map((item, index) => (
              <div key={item.title} className="reveal rounded-3xl border border-ink/[0.07] bg-white p-6 shadow-sm" style={{ transitionDelay: `${index * 0.04}s` }}>
                <h4 className="font-bold text-brand-600">{item.title}</h4>
                <p className="mt-2 leading-relaxed text-ink/58">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:pb-28">
        <div className="reveal overflow-hidden rounded-[32px] bg-ink px-7 py-14 text-white shadow-card sm:px-12 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-accent-400">Building connections</span>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">Supporting daily life and business growth.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/62">
                Sending money is about more than transferring funds. It is about supporting the people, businesses, and responsibilities that matter most.
              </p>
            </div>
            <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-4 font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand-700">
              Contact us
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <PartnerStrip eyebrow="Trusted company network" compact />
    </main>
  );
}
