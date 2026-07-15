import { ActionLink } from "@/components/ActionLink";

export function HomeCta() {
  return (
    <section id="cta" className="mx-auto max-w-7xl px-5 pb-24 pt-16 lg:pt-20">
      <div className="reveal relative overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-7 py-14 sm:px-16 sm:py-20 text-center text-white shadow-glow">
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="absolute -top-20 -right-10 h-72 w-72 rounded-full bg-accent-500/30 blur-3xl" />
        <div className="relative max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Reliable, secure, cross-border payments</h2>
          <p className="mt-4 text-lg text-white/70">With Daremit, cross-border transfers are made easy. Send and receive money from one secure wallet — start in minutes.</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <ActionLink href="#" variant="light" showArrow>Get started free</ActionLink>
            <ActionLink href="#" variant="glass">Download the app</ActionLink>
          </div>
          <p className="mt-5 text-sm text-white/50">No setup fees · Flat 0.5% · 24/7 support</p>
        </div>
      </div>
    </section>
  );
}
