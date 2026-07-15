import { ActionLink } from "@/components/ActionLink";

const steps = [
  { number: "01", title: "Sign up free", description: "Create your secure Daremit wallet in minutes. Verify once and you're ready to send." },
  { number: "02", title: "Select your recipient", description: "Add who you're sending to in any of 20+ supported countries. Save them for next time." },
  { number: "03", title: "Choose how to pay", description: "Pick mobile money, bank, wallet, or agent pickup. Confirm, and it's delivered in seconds." }
];

export function HomeProcess() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute -top-32 right-0 h-[400px] w-[600px] rounded-full bg-brand-600/30 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-[300px] w-[500px] rounded-full bg-accent-500/20 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <div className="reveal max-w-2xl text-center mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-accent-400">How it works</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Send money in three simple steps</h2>
          <p className="mt-4 text-lg text-white/55">Simply sign up, select your recipient, and choose your payment method. It&apos;s that easy.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={step.number} className="reveal relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur p-8" style={index ? { transitionDelay: `${index * 0.08}s` } : undefined}>
              <span className="text-6xl font-black text-white/10">{step.number}</span>
              <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-white/55">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-12 text-center">
          <ActionLink href="#cta" variant="lightInk" showArrow>Start your transfer now</ActionLink>
        </div>
      </div>
    </section>
  );
}
