import { AppleIcon, GooglePlayIcon } from "@/components/icons/StoreIcons";

export function AppDownloadSection() {
  return (
    <section className="border-y border-ink/[0.06] bg-brand-50/50">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold">
                <AppleIcon size={18} />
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
                  <AppleIcon />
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

function QrCorner({ className }: { className: string }) {
  return (
    <span className={`absolute grid h-7 w-7 place-items-center border-[3px] border-ink bg-white ${className}`}>
      <span className="h-2 w-2 bg-ink" />
    </span>
  );
}
