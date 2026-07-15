"use client";

import { useState } from "react";
import { CountryFlag } from "@/components/CountryFlag";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { receiveCurrencies, sendCurrencies } from "@/lib/markets";

export function TransferCalculator() {
  const [sendCurrency, setSendCurrency] = useState("USD");
  const [receiveCurrency, setReceiveCurrency] = useState("CDF");
  const selectedSendCurrency = sendCurrencies.find((currency) => currency.code === sendCurrency) ?? sendCurrencies[0];
  const selectedReceiveCurrency = receiveCurrencies.find((currency) => currency.code === receiveCurrency) ?? receiveCurrencies[0];

  return (
    <div className="reveal relative" style={{ transitionDelay: ".15s" }}>
      <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-brand-200/55 via-white to-accent-200/35 blur-2xl" />
      <form action="#cta" className="relative mx-auto max-w-md overflow-hidden rounded-[28px] border border-ink/[0.06] bg-white/95 p-5 shadow-card backdrop-blur sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Calculate Your Transfer:</p>
          <span className="w-fit rounded-full bg-accent-500/10 px-3 py-1 text-sm font-semibold text-accent-600">0.5% fee</span>
        </div>

        <div className="mt-6 space-y-5">
          <CurrencyField
            label="You send"
            input={<input type="number" defaultValue="10" min="0" className="h-full min-w-0 flex-1 bg-transparent px-4 text-xl font-semibold text-ink outline-none" aria-label="Amount you send" />}
            currencies={sendCurrencies}
            selectedCurrency={selectedSendCurrency}
            value={sendCurrency}
            onChange={setSendCurrency}
            selectLabel="Send currency"
          />
          <CurrencyField
            label="They receive"
            input={<input type="text" value="0.0" readOnly className="h-full min-w-0 flex-1 bg-transparent px-4 text-xl font-semibold text-ink/45 outline-none" aria-label="Amount they receive" />}
            currencies={receiveCurrencies}
            selectedCurrency={selectedReceiveCurrency}
            value={receiveCurrency}
            onChange={setReceiveCurrency}
            selectLabel="Receive currency"
            fieldClassName="bg-brand-50/35"
            focusClassName=""
          />
        </div>

        <div className="mt-6 rounded-[24px] border border-ink/[0.06] bg-brand-50/50 p-4">
          <div className="flex items-center justify-between gap-4">
            <span className="text-lg font-medium text-ink">Exchange Rate</span>
            <span className="h-2.5 w-16 rounded-full bg-slate-200" />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-base font-semibold text-ink/75">Remittance Amount</p>
              <span className="mt-3 block h-5 w-24 rounded-lg bg-slate-200" />
            </div>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-white px-6 py-3.5 text-base font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50">
              Get started
              <span className="text-brand-600"><ArrowIcon /></span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

type CurrencyFieldProps = {
  label: string;
  input: React.ReactNode;
  currencies: typeof sendCurrencies;
  selectedCurrency: (typeof sendCurrencies)[number];
  value: string;
  onChange: (value: string) => void;
  selectLabel: string;
  fieldClassName?: string;
  focusClassName?: string;
};

function CurrencyField({ label, input, currencies, selectedCurrency, value, onChange, selectLabel, fieldClassName = "bg-white", focusClassName = "focus-within:border-brand-300" }: CurrencyFieldProps) {
  return (
    <label className="block">
      <span className="text-xl font-semibold text-ink">{label}</span>
      <div className={`mt-3 flex h-14 items-center overflow-hidden rounded-2xl border border-ink/10 shadow-sm ${focusClassName} ${fieldClassName}`}>
        {input}
        <div className="relative flex h-full w-[126px] items-center border-l border-ink/10 px-3">
          <CountryFlag
            flagCode={selectedCurrency.flagCode}
            alt={`${selectedCurrency.country} flag`}
            width={20}
            height={15}
            className="mr-2 h-[15px] w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-ink/10"
          />
          <select aria-label={selectLabel} value={value} onChange={(event) => onChange(event.target.value)} className="h-full min-w-0 flex-1 appearance-none bg-transparent pr-6 text-sm font-semibold text-ink outline-none">
            {currencies.map((currency) => <option key={currency.code} value={currency.code}>{currency.code}</option>)}
          </select>
          <svg className="pointer-events-none absolute right-3 h-4 w-4 text-ink" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </label>
  );
}
