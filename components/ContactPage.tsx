import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { PartnerStrip } from "@/components/PartnerStrip";

const contactMethods = [
  {
    title: "Email support",
    detail: "info@daremit.ca",
    description: "Best for account questions, documents, and non-urgent transfer support."
  },
  {
    title: "Phone support",
    detail: "+1 778 900 7002",
    description: "Speak with the team when a transfer needs a little extra attention."
  },
  {
    title: "In-app chat",
    detail: "Available 24/7",
    description: "Get guided help from inside your Daremit wallet while you manage a transfer."
  }
];

const offices = [
  {
    country: "Kenya",
    city: "Nairobi",
    lines: ["Jadala Place, Ngong Lane", "Ngong Road", "+(254) 222 123 456", "info@daremit.com"]
  },
  {
    country: "Canada",
    city: "Vancouver",
    lines: ["Green Lamp", "410 West Georgia Street", "+1 778 900 7002", "info@daremit.ca"]
  }
];

function ContactIcon({ index }: { index: number }) {
  const paths = [
    "M4 6h16v12H4z M4 7l8 6 8-6",
    "M7 5c1 7 5 11 12 12l-2.5 3c-8-1.5-13-6.5-14.5-14L5 3z",
    "M5 7h14v9H9l-4 4z"
  ];

  return (
    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-glow">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d={paths[index]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function MessagePanel() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.08] p-6 text-white shadow-card backdrop-blur">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-accent-400 to-brand-400" />
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-white/50">Support desk</p>
          <h2 className="mt-2 text-2xl font-extrabold">How can we help?</h2>
        </div>
        <span className="rounded-full bg-accent-500/15 px-3 py-1 text-sm font-semibold text-accent-300">24/7</span>
      </div>
      <div className="mt-7 space-y-3">
        {["Transfer status", "Account verification", "Payment methods", "Business inquiries"].map((item, index) => (
          <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3">
            <span className="text-sm font-semibold text-white/80">{item}</span>
            <span className="text-xs font-bold text-white/35">0{index + 1}</span>
          </div>
        ))}
      </div>
      <div className="mt-7 rounded-2xl bg-white p-4 text-ink">
        <p className="text-sm font-semibold text-ink/45">Average first response</p>
        <p className="mt-1 text-3xl font-extrabold text-brand-700">under 10 min</p>
      </div>
    </div>
  );
}

function TextField({
  id,
  label,
  type = "text",
  multiline = false
}: {
  id: string;
  label: string;
  type?: string;
  multiline?: boolean;
}) {
  const fieldClass =
    "mt-2.5 w-full rounded-2xl border border-ink/[0.08] bg-white px-4 text-ink outline-none transition placeholder:text-ink/30 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";

  return (
    <label htmlFor={id} className="block">
      <span className="text-sm font-semibold text-ink/70">{label}</span>
      {multiline ? (
        <textarea id={id} rows={5} className={`${fieldClass} resize-y py-3`} />
      ) : (
        <input id={id} type={type} className={`${fieldClass} h-12`} />
      )}
    </label>
  );
}

export function ContactPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 hero-grid opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,146,255,0.22),rgba(11,16,49,0)_42%,rgba(255,158,58,0.12))] pointer-events-none" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-28">
          <div className="reveal">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-accent-300">
              Contact Daremit
            </span>
            <h1 className="mt-6 max-w-4xl text-[44px] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Let&apos;s make your next transfer easier.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
              Questions about a payment, account setup, business transfers, or supported countries? Reach the team and get clear help from people who understand cross-border money movement.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#message" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-4 font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand-700">
                Send a message
                <ArrowIcon />
              </a>
              <a href="mailto:info@daremit.ca" className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/15">
                info@daremit.ca
              </a>
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: ".1s" }}>
            <MessagePanel />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {contactMethods.map((method, index) => (
            <article key={method.title} className="reveal rounded-[28px] border border-ink/[0.07] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-card" style={{ transitionDelay: `${index * 0.05}s` }}>
              <ContactIcon index={index} />
              <h2 className="mt-5 text-xl font-bold text-ink">{method.title}</h2>
              <p className="mt-1 font-semibold text-brand-700">{method.detail}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/55">{method.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="message" className="border-y border-ink/[0.06] bg-brand-50/45">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.82fr_1.18fr] lg:items-start lg:py-28">
          <div className="reveal lg:sticky lg:top-28">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Feedback and inquiry</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Tell us what you need.</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/60">
              Use the form for questions, suggestions, transfer concerns, or partnership conversations. We&apos;ll route your message to the right team.
            </p>
            <div className="mt-8 rounded-[28px] bg-ink p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent-400">Direct line</p>
              <p className="mt-4 text-2xl font-extrabold">+1 778 900 7002</p>
              <p className="mt-2 text-white/55">410 West Georgia Street, Vancouver, Canada</p>
            </div>
          </div>

          <form className="reveal rounded-[28px] border border-ink/[0.07] bg-white p-6 shadow-card sm:p-8" style={{ transitionDelay: ".08s" }}>
            <div className="grid gap-6">
              <TextField id="name" label="Your Name" />
              <div className="grid gap-6 sm:grid-cols-2">
                <TextField id="phone" label="Your Phone" type="tel" />
                <TextField id="email" label="Your Email" type="email" />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <TextField id="subject" label="Subject" />
                <TextField id="website" label="Website" type="url" />
              </div>
              <TextField id="description" label="Description" multiline />
              <button type="submit" className="inline-flex w-fit items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-4 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-brand-700">
                Send message
                <ArrowIcon />
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <div className="reveal max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Office locations</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Meet us where we work.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {offices.map((office, index) => (
            <article key={office.country} className="reveal overflow-hidden rounded-[28px] border border-ink/[0.07] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card" style={{ transitionDelay: `${index * 0.06}s` }}>
              <div className="h-2 bg-gradient-to-r from-brand-500 to-accent-500" />
              <div className="p-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{office.country}</p>
                <h3 className="mt-2 text-2xl font-extrabold text-ink">{office.city}</h3>
                <div className="mt-5 space-y-2 text-ink/60">
                  {office.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PartnerStrip eyebrow="Trusted network" compact />
    </main>
  );
}
