import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { BenefitStrip } from "@/components/marketing/BenefitStrip";
import { MarketingHero } from "@/components/marketing/MarketingHero";
import { SectionIntro } from "@/components/marketing/SectionIntro";
import { SplitCta } from "@/components/marketing/SplitCta";
import { PartnerStrip } from "@/components/PartnerStrip";

const personalUses = [
  {
    title: "Family support",
    description: "Send steady support to loved ones for bills, essentials, and everyday needs."
  },
  {
    title: "Education payments",
    description: "Handle school fees, student support, and education costs across borders."
  },
  {
    title: "Personal expenses",
    description: "Move funds for rent, services, care, travel, and personal responsibilities."
  },
  {
    title: "Urgent transfers",
    description: "Get money moving quickly when timing matters and your recipient is waiting."
  }
];

const steps = [
  {
    number: "01",
    label: "One",
    title: "Setting Up an Account",
    description: "Getting started with Daremit is a breeze. Sign up online or through our app in just a few minutes."
  },
  {
    number: "02",
    label: "Two",
    title: "Sending Money",
    description: "Select your recipient, input the amount, and pick your payment method. Review the details, confirm, and you're done!"
  },
  {
    number: "03",
    label: "Three",
    title: "Receiving Money",
    description: "Recipients can choose to receive funds through mobile money, directly into their bank account, via a wallet, or by picking up cash from one of our agents."
  }
];

const trustPoints = ["Competitive exchange rates", "Low fees", "Real-time tracking", "Flexible payout methods"];

function TransferPreview() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute inset-0 translate-y-6 rounded-[36px] bg-brand-100/80 blur-2xl" />
      <div className="relative overflow-hidden rounded-[32px] border border-ink/[0.08] bg-white p-5 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink/40">Personal transfer</p>
            <p className="mt-1 text-2xl font-extrabold text-ink">$850.00</p>
          </div>
          <span className="rounded-full bg-accent-500/12 px-3 py-1 text-sm font-bold text-accent-600">Ready</span>
        </div>

        <div className="mt-6 rounded-[26px] bg-ink p-5 text-white">
          <div className="flex items-center justify-between text-sm text-white/55">
            <span>Canada</span>
            <span>Kenya</span>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 font-bold">CA</span>
            <div className="h-px flex-1 bg-white/15" />
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-500 text-white shadow-glow">
              <ArrowIcon />
            </span>
            <div className="h-px flex-1 bg-white/15" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 font-bold">KE</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Track the transfer from confirmation to delivery, with your recipient details saved for next time.
          </p>
        </div>

        <div className="mt-4 grid gap-3">
          {["Recipient selected", "Fee shown upfront", "Delivery method confirmed"].map((item) => (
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

export function PersonalPage() {
  return (
    <main>
      <MarketingHero
        eyebrow="Personal remittances"
        title={<>Solutions to<span className="block gradient-text animate-shimmer">Individuals</span></>}
        description={<>Daremit is designed for individuals who need a simple, secure way to send money internationally. Whether you&apos;re supporting loved ones, paying for services, or handling personal transactions, we offer fast transfers, competitive rates, and an easy-to-use interface to make the process hassle-free.</>}
        primaryAction={{ href: "/#cta", label: "Start your transfer" }}
        secondaryAction={{ href: "#how-it-works", label: "See how it works" }}
        visual={<TransferPreview />}
        gridClassName="lg:grid-cols-[1.08fr_.92fr]"
      />

      <BenefitStrip items={trustPoints} />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:py-28">
        <div className="reveal overflow-hidden rounded-[32px] bg-brand-50 shadow-sm">
          <div className="aspect-[4/3] p-8">
            <div className="flex h-full flex-col justify-between rounded-[28px] bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-bold text-brand-700">Everyday use</span>
                <span className="text-sm font-semibold text-ink/35">Daremit wallet</span>
              </div>
              <div className="space-y-4">
                <div className="h-3 w-1/2 rounded-full bg-ink/10" />
                <div className="h-3 w-3/4 rounded-full bg-ink/10" />
                <div className="grid grid-cols-3 gap-3">
                  {["Family", "School", "Bills"].map((item) => (
                    <div key={item} className="rounded-2xl bg-brand-50 p-4 text-center text-sm font-bold text-brand-700">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-ink p-4 text-white">
                <p className="text-sm text-white/55">Next transfer</p>
                <p className="mt-1 text-2xl font-extrabold">Fast, clear, secure</p>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal" style={{ transitionDelay: ".08s" }}>
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Built for personal needs</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Manage personal remittances without the usual friction.</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/60">
            <p>
              At Daremit, we cater to individuals who need a reliable, fast, and secure way to manage personal remittances. Whether you&apos;re sending money to support family, pay for education, or handle personal expenses abroad, our platform is designed to meet your specific needs.
            </p>
            <p>
              With competitive exchange rates, low fees, and a user-friendly interface, we make international transfers seamless and accessible. Our focus is on providing a solution that simplifies the process for you, ensuring that your money reaches its destination quickly and safely, no matter where it&apos;s going.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/[0.06] bg-brand-50/45">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
          <SectionIntro
            eyebrow="Common uses"
            title="For the real reasons people send money"
            description="Personal transfers are often practical, emotional, and time-sensitive. Daremit keeps the experience clear from the first amount entered to final delivery."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {personalUses.map((item, index) => (
              <article key={item.title} className="reveal rounded-[28px] border border-ink/[0.07] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-card" style={{ transitionDelay: `${index * 0.05}s` }}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-sm font-extrabold text-white shadow-glow">0{index + 1}</span>
                <h3 className="mt-6 text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/58">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <SectionIntro
          eyebrow="How it works"
          title="Send in three clear steps"
          description="Sending money with Daremit is fast, simple, and secure. Our platform streamlines the process to make international transfers easy for you. Discover how our service works in just a few steps!"
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="reveal relative rounded-[30px] border border-ink/[0.07] bg-white p-7 shadow-sm" style={{ transitionDelay: `${index * 0.06}s` }}>
              <div className="flex items-start justify-between gap-4">
                <span className="text-6xl font-extrabold leading-none text-brand-50">{step.label}</span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-500 text-sm font-extrabold text-white shadow-[0_16px_35px_-18px_rgba(255,158,58,0.75)]">{step.number}</span>
              </div>
              <h3 className="mt-8 text-xl font-bold text-ink">{step.title}</h3>
              <p className="mt-4 leading-relaxed text-ink/58">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <SplitCta
        eyebrow="Ready when you are"
        title="Support the people who matter, from one secure wallet."
        description="Create your account, add your recipient, review the cost, and send with confidence."
        action={{ href: "/#cta", label: "Get started" }}
      />

      <PartnerStrip eyebrow="Trusted by global payment partners" compact />
    </main>
  );
}
