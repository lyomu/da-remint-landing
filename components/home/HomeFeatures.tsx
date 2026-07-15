type FeatureIcon = "bolt" | "shield" | "fee" | "support" | "tracking" | "payment";

const features: Array<{ title: string; description: string; icon: FeatureIcon }> = [
  { title: "Instant delivery", description: "Most transfers land in seconds. Recipients get their money in real time — no waiting days for it to clear.", icon: "bolt" },
  { title: "Bank-grade security", description: "256-bit encryption, fraud monitoring, and regulated infrastructure protect every transaction, end to end.", icon: "shield" },
  { title: "One flat 0.5% fee", description: "No hidden markups, no surprise charges. You see the exact rate and fee before you ever hit send.", icon: "fee" },
  { title: "24/7 support", description: "Real humans, any time zone. Our support team is on hand around the clock whenever you need a hand.", icon: "support" },
  { title: "Real-time tracking", description: "Follow every transfer from sent to received with live status updates and instant notifications.", icon: "tracking" },
  { title: "Pay any way", description: "Mobile money, bank transfers, wallets, or agent pickups — choose whatever works best for your recipient.", icon: "payment" }
];

export function HomeFeatures() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
      <div className="reveal max-w-2xl mx-auto text-center">
        <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Why Daremit</span>
        <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Everything you need to move money with confidence</h2>
        <p className="mt-4 text-lg text-ink/60">From your first transfer to your thousandth, Daremit keeps it fast, transparent, and secure.</p>
      </div>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((feature, index) => (
          <div key={feature.title} className="reveal group rounded-3xl border border-ink/[0.07] bg-white p-7 hover:shadow-card hover:-translate-y-1 transition-all duration-300" style={index % 3 ? { transitionDelay: `${(index % 3) * 0.05}s` } : undefined}>
            <span className={`grid place-items-center h-12 w-12 rounded-2xl text-white shadow-glow ${index % 2 ? "bg-accent-500" : "bg-brand-600"}`}>
              <FeatureIcon type={feature.icon} />
            </span>
            <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
            <p className="mt-2 text-ink/60">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeatureIcon({ type }: { type: FeatureIcon }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;
  if (type === "bolt") return <svg {...common}><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>;
  if (type === "shield") return <svg {...common}><path d="M12 2l8 4v5c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V6l8-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (type === "fee") return <svg {...common}><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (type === "support") return <svg {...common}><path d="M3 12a9 9 0 1018 0 9 9 0 00-18 0z" stroke="currentColor" strokeWidth="2" /><path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (type === "tracking") return <svg {...common}><path d="M3 17l5-5 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M16 8h4v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  return <svg {...common}><path d="M2 7h20M2 12h20M2 17h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="8" cy="7" r="2" fill="#fff" /><circle cx="16" cy="17" r="2" fill="#fff" /></svg>;
}
