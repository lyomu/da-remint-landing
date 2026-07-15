import { ActionLink } from "@/components/ActionLink";
import { AppleIcon, GooglePlayIcon } from "@/components/icons/StoreIcons";
import { RatingStars } from "@/components/RatingStars";
import { TransferCalculator } from "@/components/home/TransferCalculator";

const stats = [
  { value: "8,000", accent: "+", label: "Active senders" },
  { value: "$70", accent: "M", label: "Paid to beneficiaries" },
  { value: "20", accent: "+", label: "Countries served" },
  { value: "99.9", accent: "%", label: "Uptime guarantee" }
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[480px] w-[820px] rounded-full bg-brand-200/40 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-12 lg:pt-24 lg:pb-20 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <div className="reveal">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/70 backdrop-blur px-3.5 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-accent-500" />
            Trusted by 8,000+ senders worldwide
          </div>

          <h1 className="mt-6 text-[42px] leading-[1.05] sm:text-6xl font-extrabold tracking-tight text-ink">
            Reliable, secure
            <span className="block gradient-text animate-shimmer">cross-border payments</span>
          </h1>

          <p className="mt-6 text-lg text-ink/60 max-w-xl leading-relaxed">
            With Daremit, cross-border transfers are made easy. Send and receive money across 20+ countries from one secure wallet — instant delivery, a flat 0.5% fee, and bank-grade security.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <ActionLink href="#cta" showArrow>Start your transfer</ActionLink>
            <div className="flex gap-3">
              <a href="#" className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl border border-ink/10 bg-white font-semibold hover:border-brand-200 hover:bg-brand-50/50 transition">
                <AppleIcon />
                App Store
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl border border-ink/10 bg-white font-semibold hover:border-brand-200 hover:bg-brand-50/50 transition">
                <GooglePlayIcon size={18} detailed />
                Google Play
              </a>
            </div>
          </div>

          <div className="mt-9 flex items-center gap-5 text-sm text-ink/50">
            <div className="flex -space-x-2.5">
              <span className="h-8 w-8 rounded-full ring-2 ring-white bg-gradient-to-br from-brand-400 to-brand-600" />
              <span className="h-8 w-8 rounded-full ring-2 ring-white bg-gradient-to-br from-accent-400 to-accent-600" />
              <span className="h-8 w-8 rounded-full ring-2 ring-white bg-gradient-to-br from-brand-600 to-brand-900" />
              <span className="h-8 w-8 rounded-full ring-2 ring-white bg-gradient-to-br from-accent-500 to-brand-500" />
            </div>
            <div className="flex items-center gap-1.5">
              <RatingStars className="flex text-amber-400" />
              <span><strong className="text-ink">4.9/5</strong> from real senders</span>
            </div>
          </div>
        </div>

        <TransferCalculator />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-16">
        <div className="reveal rounded-3xl border border-ink/[0.06] bg-ink text-white shadow-card overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="p-7 text-center">
                <p className="text-3xl sm:text-4xl font-extrabold">{stat.value}<span className="text-accent-400">{stat.accent}</span></p>
                <p className="mt-1 text-sm text-white/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
