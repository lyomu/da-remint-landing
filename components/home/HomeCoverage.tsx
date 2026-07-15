import { CountryFlag } from "@/components/CountryFlag";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { sendFromCountries, sendToCountries, type CoverageCountry } from "@/lib/markets";

const coverageStats = [
  { value: "20+", label: "Countries" },
  { value: "3", label: "Continents" },
  { value: "0.5%", label: "Flat fee" }
];

export function HomeCoverage() {
  return (
    <section id="coverage" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
      <div className="reveal text-center">
        <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Global coverage</span>
        <h2 className="mx-auto mt-3 max-w-5xl text-3xl font-extrabold tracking-tight sm:text-5xl">Send across 20+ countries, from one wallet</h2>
        <p className="mx-auto mt-4 max-w-4xl text-lg leading-relaxed text-ink/60 sm:text-xl">From Vancouver to Lagos, Amsterdam to Nairobi — Daremit connects senders and families across continents with the same speed and transparency.</p>
        <div className="mx-auto mt-7 grid max-w-2xl grid-cols-3 gap-3 sm:gap-4">
          {coverageStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-ink/[0.07] p-4 sm:p-5">
              <p className="text-2xl font-extrabold text-brand-600">{stat.value}</p>
              <p className="text-sm text-ink/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="reveal mt-14 rounded-[28px] border border-ink/[0.06] bg-brand-50/60 p-6 sm:p-8 lg:p-10" style={{ transitionDelay: ".1s" }}>
        <div className="text-center">
          <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Available transfer routes</h3>
          <p className="mt-2 text-ink/55">Send from our supported markets to beneficiaries across Africa.</p>
        </div>
        <div className="mt-9">
          <CountryList label="Send from" countries={sendFromCountries} />
          <div className="flex items-center gap-4 max-w-xs mx-auto mt-8 mb-8">
            <div className="flex-1 h-px bg-ink/[0.10]" />
            <div className="grid place-items-center h-10 w-10 rounded-full bg-brand-600 shadow-glow shrink-0 text-white"><ArrowIcon /></div>
            <div className="flex-1 h-px bg-ink/[0.10]" />
          </div>
          <CountryList label="Send to" countries={sendToCountries} />
        </div>
      </div>
    </section>
  );
}

function CountryList({ label, countries }: { label: string; countries: CoverageCountry[] }) {
  return (
    <div className="text-center">
      <p className="text-sm font-medium text-ink/50 mb-5">{label}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {countries.map((country) => <CountryChip key={country.name} country={country} />)}
      </div>
    </div>
  );
}

function CountryChip({ country }: { country: CoverageCountry }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm transition hover:border-brand-200 hover:shadow-card">
      <CountryFlag flagCode={country.flagCode} />
      <span className="whitespace-nowrap text-[15px] font-semibold text-ink">{country.name}</span>
    </div>
  );
}
