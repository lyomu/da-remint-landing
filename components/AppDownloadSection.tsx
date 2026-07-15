export function AppDownloadSection() {
  return (
    <section className="border-y border-ink/[0.06] bg-brand-50/50">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.5 1.5c.1 1-.3 2-1 2.8-.7.8-1.8 1.4-2.8 1.3-.1-1 .4-2 1-2.7.7-.8 1.9-1.4 2.8-1.4zM19 17.4c-.5 1.1-.7 1.6-1.3 2.6-.9 1.4-2.2 3.1-3.8 3.1-1.4 0-1.8-.9-3.7-.9s-2.3.9-3.7.9c-1.6 0-2.8-1.6-3.7-2.9C-.5 16.4-.8 11 1.4 8.3c1-1.3 2.6-2.1 4.1-2.1 1.5 0 2.5.9 3.8.9 1.2 0 2-.9 3.8-.9 1.3 0 2.7.7 3.7 1.9-3.3 1.8-2.7 6.5.4 7.7z" />
                </svg>
                <span>
                  <strong>4.8★</strong> <span className="text-ink/50">App Store</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-2 font-semibold">
                <GooglePlayIcon className="h-4 w-4" />
                <span>
                  <strong>4.8★</strong> <span className="text-ink/50">Google Play</span>
                </span>
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Get the app for managing money everywhere
            </h2>
            <p className="mt-4 text-lg text-ink/60">
              Send, track, and receive from one secure wallet — wherever you are. Scan the code or grab it from your store.
            </p>

            <div className="mt-8 flex items-center gap-6">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-card">
                <div
                  className="absolute inset-3"
                  style={{
                    backgroundImage: "radial-gradient(#0b1031 1.1px, transparent 1.3px)",
                    backgroundSize: "6px 6px"
                  }}
                />
                <QrCorner className="left-3 top-3" />
                <QrCorner className="right-3 top-3" />
                <QrCorner className="bottom-3 left-3" />
              </div>
              <div className="flex flex-col gap-3">
                <a href="#" className="inline-flex items-center gap-2.5 rounded-xl bg-ink px-5 py-3 font-semibold text-white transition hover:bg-ink/90">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.5 1.5c.1 1-.3 2-1 2.8-.7.8-1.8 1.4-2.8 1.3-.1-1 .4-2 1-2.7.7-.8 1.9-1.4 2.8-1.4zM19 17.4c-.5 1.1-.7 1.6-1.3 2.6-.9 1.4-2.2 3.1-3.8 3.1-1.4 0-1.8-.9-3.7-.9s-2.3.9-3.7.9c-1.6 0-2.8-1.6-3.7-2.9C-.5 16.4-.8 11 1.4 8.3c1-1.3 2.6-2.1 4.1-2.1 1.5 0 2.5.9 3.8.9 1.2 0 2-.9 3.8-.9 1.3 0 2.7.7 3.7 1.9-3.3 1.8-2.7 6.5.4 7.7z" />
                  </svg>
                  <span className="text-left leading-tight">
                    <span className="block text-[10px] font-medium text-white/60">Download on the</span>
                    App Store
                  </span>
                </a>
                <a href="#" className="inline-flex items-center gap-2.5 rounded-xl bg-ink px-5 py-3 font-semibold text-white transition hover:bg-ink/90">
                  <GooglePlayIcon className="h-[18px] w-[18px]" />
                  <span className="text-left leading-tight">
                    <span className="block text-[10px] font-medium text-white/60">GET IT ON</span>
                    Google Play
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="reveal relative h-[360px]" style={{ transitionDelay: ".1s" }}>
            <div className="absolute inset-0 grid place-items-center">
              <div className="absolute h-64 w-64 rounded-full bg-brand-200/40 blur-3xl" />
              <div className="relative -translate-x-10 -translate-y-6 -rotate-6 rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-5 text-white shadow-card w-64">
                <p className="text-xs text-white/70">USD Balance</p>
                <p className="mt-1 text-3xl font-extrabold">$6,250</p>
                <div className="mt-4 flex gap-2">
                  <span className="h-7 w-10 rounded-md bg-white/25" />
                  <span className="self-center text-xs text-white/70">•••• 6888</span>
                </div>
              </div>
              <div className="relative w-60 translate-x-16 translate-y-10 rotate-[5deg] rounded-3xl border border-ink/[0.06] bg-white p-5 text-ink shadow-card">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink/45">You send</span>
                  <span className="text-base" aria-label="Canada">🇨🇦</span>
                </div>
                <p className="mt-1 text-2xl font-extrabold">$1,000.00</p>
                <div className="my-3 h-px bg-ink/10" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink/45">They receive</span>
                  <span className="text-base" aria-label="Nigeria">🇳🇬</span>
                </div>
                <p className="mt-1 text-2xl font-extrabold text-brand-700">₦1,180,500</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 2.5v19l11-9.5L3 2.5z" fill="#ff9e3a" />
      <path d="M14 12L3 21.5l13-7.3L14 12z" fill="#0092ff" />
      <path d="M14 12l3-2.2L4.7 2.6 14 12z" fill="#33adff" />
      <path d="M17 9.8L20.6 12c.9.5.9 1.5 0 2L17 14.2 14 12l3-2.2z" fill="#0075d4" />
    </svg>
  );
}

function QrCorner({ className }: { className: string }) {
  return (
    <span className={`absolute grid h-7 w-7 place-items-center border-[3px] border-ink bg-white ${className}`}>
      <span className="h-2 w-2 bg-ink" />
    </span>
  );
}
