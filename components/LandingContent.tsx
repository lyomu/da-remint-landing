"use client";

import { useState } from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ArrowIcon } from "@/components/icons/ArrowIcon";

const sendCurrencies = [
  { code: "USD", flag: "🇺🇸" },
  { code: "CAD", flag: "🇨🇦" },
  { code: "EUR", flag: "🇪🇺" },
  { code: "GBP", flag: "🇬🇧" }
];

const receiveCurrencies = [
  { code: "CDF", flag: "🇨🇩" },
  { code: "NGN", flag: "🇳🇬" },
  { code: "KES", flag: "🇰🇪" },
  { code: "GHS", flag: "🇬🇭" }
];

export function LandingContent() {
  const [sendCurrency, setSendCurrency] = useState("USD");
  const [receiveCurrency, setReceiveCurrency] = useState("CDF");
  const selectedSendCurrency = sendCurrencies.find((currency) => currency.code === sendCurrency) ?? sendCurrencies[0];
  const selectedReceiveCurrency = receiveCurrencies.find((currency) => currency.code === receiveCurrency) ?? receiveCurrencies[0];

  return (
    <>
      <main>
          {/* HERO */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 grid-bg pointer-events-none"></div>
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[480px] w-[820px] rounded-full bg-brand-200/40 blur-[120px] pointer-events-none"></div>

            <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-12 lg:pt-24 lg:pb-20 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              {/* copy */}
              <div className="reveal">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/70 backdrop-blur px-3.5 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent-500"></span>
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
                  <a href="#cta" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-brand-600 text-white font-semibold shadow-glow hover:bg-brand-700 transition-all hover:-translate-y-0.5">
                    Start your transfer
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                  <div className="flex gap-3">
                    <a href="#" className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl border border-ink/10 bg-white font-semibold hover:border-brand-200 hover:bg-brand-50/50 transition">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 1.5c.1 1-.3 2-1 2.8-.7.8-1.8 1.4-2.8 1.3-.1-1 .4-2 1-2.7.7-.8 1.9-1.4 2.8-1.4zM19 17.4c-.5 1.1-.7 1.6-1.3 2.6-.9 1.4-2.2 3.1-3.8 3.1-1.4 0-1.8-.9-3.7-.9s-2.3.9-3.7.9c-1.6 0-2.8-1.6-3.7-2.9C-.5 16.4-.8 11 1.4 8.3c1-1.3 2.6-2.1 4.1-2.1 1.5 0 2.5.9 3.8.9 1.2 0 2-.9 3.8-.9 1.3 0 2.7.7 3.7 1.9-3.3 1.8-2.7 6.5.4 7.7z"/></svg>
                      App Store
                    </a>
                    <a href="#" className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl border border-ink/10 bg-white font-semibold hover:border-brand-200 hover:bg-brand-50/50 transition">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 2.5v19l11-9.5L3 2.5z" fill="#ff9e3a"/><path d="M14 12L3 21.5c.4.3 1 .3 1.7-.1L17 14.2 14 12z" fill="#0092ff"/><path d="M14 12l3-2.2L4.7 2.6C4 2.2 3.4 2.2 3 2.5L14 12z" fill="#33adff"/><path d="M17 9.8L20.6 12c.9.5.9 1.5 0 2L17 14.2 14 12l3-2.2z" fill="#0075d4"/></svg>
                      Google Play
                    </a>
                  </div>
                </div>

                <div className="mt-9 flex items-center gap-5 text-sm text-ink/50">
                  <div className="flex -space-x-2.5">
                    <span className="h-8 w-8 rounded-full ring-2 ring-white bg-gradient-to-br from-brand-400 to-brand-600"></span>
                    <span className="h-8 w-8 rounded-full ring-2 ring-white bg-gradient-to-br from-accent-400 to-accent-600"></span>
                    <span className="h-8 w-8 rounded-full ring-2 ring-white bg-gradient-to-br from-brand-600 to-brand-900"></span>
                    <span className="h-8 w-8 rounded-full ring-2 ring-white bg-gradient-to-br from-accent-500 to-brand-500"></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-amber-400">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg>
                    </div>
                    <span><strong className="text-ink">4.9/5</strong> from real senders</span>
                  </div>
                </div>
              </div>

              {/* exchange form */}
              <div className="reveal relative" style={{ transitionDelay: ".15s" }}>
                <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-brand-200/55 via-white to-accent-200/35 blur-2xl"></div>
                <form action="#cta" className="relative mx-auto max-w-md overflow-hidden rounded-[28px] border border-ink/[0.06] bg-white/95 p-5 shadow-card backdrop-blur sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Calculate Your Transfer:</p>
                    <span className="w-fit rounded-full bg-accent-500/10 px-3 py-1 text-sm font-semibold text-accent-600">0.5% fee</span>
                  </div>

                  <div className="mt-6 space-y-5">
                    <label className="block">
                      <span className="text-xl font-semibold text-ink">You send</span>
                      <div className="mt-3 flex h-14 items-center overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm focus-within:border-brand-300">
                        <input
                          type="number"
                          defaultValue="10"
                          min="0"
                          className="h-full min-w-0 flex-1 bg-transparent px-4 text-xl font-semibold text-ink outline-none"
                          aria-label="Amount you send"
                        />
                        <div className="relative flex h-full w-[126px] items-center border-l border-ink/10 px-3">
                          <span className="mr-1.5 text-lg leading-none">{selectedSendCurrency.flag}</span>
                          <select
                            aria-label="Send currency"
                            value={sendCurrency}
                            onChange={(event) => setSendCurrency(event.target.value)}
                            className="h-full min-w-0 flex-1 appearance-none bg-transparent pr-6 text-lg font-semibold text-ink outline-none"
                          >
                            {sendCurrencies.map((currency) => (
                              <option key={currency.code} value={currency.code}>
                                {currency.code}
                              </option>
                            ))}
                          </select>
                          <svg className="pointer-events-none absolute right-3 h-4 w-4 text-ink" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    </label>

                    <label className="block">
                      <span className="text-xl font-semibold text-ink">They receive</span>
                      <div className="mt-3 flex h-14 items-center overflow-hidden rounded-2xl border border-ink/10 bg-brand-50/35 shadow-sm">
                        <input
                          type="text"
                          value="0.0"
                          readOnly
                          className="h-full min-w-0 flex-1 bg-transparent px-4 text-xl font-semibold text-ink/45 outline-none"
                          aria-label="Amount they receive"
                        />
                        <div className="relative flex h-full w-[126px] items-center border-l border-ink/10 px-3">
                          <span className="mr-1.5 text-lg leading-none">{selectedReceiveCurrency.flag}</span>
                          <select
                            aria-label="Receive currency"
                            value={receiveCurrency}
                            onChange={(event) => setReceiveCurrency(event.target.value)}
                            className="h-full min-w-0 flex-1 appearance-none bg-transparent pr-6 text-lg font-semibold text-ink outline-none"
                          >
                            {receiveCurrencies.map((currency) => (
                              <option key={currency.code} value={currency.code}>
                                {currency.code}
                              </option>
                            ))}
                          </select>
                          <svg className="pointer-events-none absolute right-3 h-4 w-4 text-ink" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    </label>
                  </div>

                  <div className="mt-6 rounded-[24px] border border-ink/[0.06] bg-brand-50/50 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-lg font-medium text-ink">Exchange Rate</span>
                      <span className="h-2.5 w-16 rounded-full bg-slate-200"></span>
                    </div>
                    <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                      <div>
                        <p className="text-base font-semibold text-ink/75">Remittance Amount</p>
                        <span className="mt-3 block h-5 w-24 rounded-lg bg-slate-200"></span>
                      </div>
                      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-white px-6 py-3.5 text-base font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50">
                        Get started
                        <span className="text-brand-600">
                          <ArrowIcon />
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              <div className="hidden">
                <div className="absolute -inset-6 bg-gradient-to-tr from-brand-200/50 via-accent-200/30 to-transparent blur-2xl rounded-[40px]"></div>
                <div className="relative animate-float">
                  <div className="rounded-[28px] bg-white shadow-card border border-ink/[0.06] p-6 max-w-md mx-auto">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-ink/50">You send</span>
                      <span className="text-xs font-medium text-accent-600 bg-accent-500/10 px-2.5 py-1 rounded-full">0.5% fee</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <input defaultValue="1,000.00" className="text-3xl font-extrabold bg-transparent w-40 outline-none" />
                      <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-50 font-semibold text-sm">
                        <span className="text-base">🇨🇦</span> CAD
                      </span>
                    </div>

                    <div className="my-4 relative">
                      <div className="h-px bg-ink/10"></div>
                      <span className="absolute left-1/2 -translate-x-1/2 -top-3.5 grid place-items-center h-7 w-7 rounded-full bg-white border border-ink/10 text-brand-600">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M7 4v13m0 0l-3-3m3 3l3-3M17 20V7m0 0l3 3m-3-3l-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-ink/50">They receive</span>
                      <span className="text-xs text-ink/40">in seconds</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-3xl font-extrabold text-brand-700">1,180,500</span>
                      <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-50 font-semibold text-sm">
                        <span className="text-base">🇳🇬</span> NGN
                      </span>
                    </div>

                    <button className="mt-6 w-full py-3.5 rounded-2xl bg-brand-600 text-white font-semibold shadow-glow hover:bg-brand-700 transition flex items-center justify-center gap-2">
                      Send money
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </div>

                  {/* floating chips */}
                  <div className="absolute -left-4 sm:-left-8 top-10 bg-white rounded-2xl shadow-card border border-ink/[0.06] px-4 py-3 flex items-center gap-2.5">
                    <span className="grid place-items-center h-9 w-9 rounded-full bg-accent-500/10 text-accent-600">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-tight">Delivered</p>
                      <p className="text-xs text-ink/50">to Kinshasa · 4s</p>
                    </div>
                  </div>
                  <div className="absolute -right-3 sm:-right-6 bottom-8 bg-white rounded-2xl shadow-card border border-ink/[0.06] px-4 py-3 flex items-center gap-2.5">
                    <span className="grid place-items-center h-9 w-9 rounded-full bg-brand-600/10 text-brand-600">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2l8 4v5c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V6l8-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-tight">Bank-grade</p>
                      <p className="text-xs text-ink/50">256-bit secured</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats bar */}
            <div className="relative mx-auto max-w-7xl px-5 pb-16">
              <div className="reveal rounded-3xl border border-ink/[0.06] bg-ink text-white shadow-card overflow-hidden">
                <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
                  <div className="p-7 text-center">
                    <p className="text-3xl sm:text-4xl font-extrabold">8,000<span className="text-accent-400">+</span></p>
                    <p className="mt-1 text-sm text-white/55">Active senders</p>
                  </div>
                  <div className="p-7 text-center">
                    <p className="text-3xl sm:text-4xl font-extrabold">$70<span className="text-accent-400">M</span></p>
                    <p className="mt-1 text-sm text-white/55">Paid to beneficiaries</p>
                  </div>
                  <div className="p-7 text-center">
                    <p className="text-3xl sm:text-4xl font-extrabold">20<span className="text-accent-400">+</span></p>
                    <p className="mt-1 text-sm text-white/55">Countries served</p>
                  </div>
                  <div className="p-7 text-center">
                    <p className="text-3xl sm:text-4xl font-extrabold">99.9<span className="text-accent-400">%</span></p>
                    <p className="mt-1 text-sm text-white/55">Uptime guarantee</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* LOGO / payment methods marquee */}
          <section className="border-y border-ink/[0.06] bg-brand-50/40">
            <div className="mx-auto max-w-7xl px-5 py-8">
              <p className="text-center text-sm font-medium text-ink/40">One wallet. Every way to pay and get paid.</p>
              <div className="mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
                <div className="flex w-max marquee gap-12 text-ink/45 font-semibold">
                  {/* duplicated for seamless loop */}
                  <span className="flex items-center gap-2 whitespace-nowrap">🏦 Bank transfers</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">📱 Mobile money</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">💳 Card &amp; wallets</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">📍 Agent pickup</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">🇳🇬 Naira</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">🇰🇪 M-Pesa</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">🇬🇭 Cedi</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">🏦 Bank transfers</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">📱 Mobile money</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">💳 Card &amp; wallets</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">📍 Agent pickup</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">🇳🇬 Naira</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">🇰🇪 M-Pesa</span>
                  <span className="flex items-center gap-2 whitespace-nowrap">🇬🇭 Cedi</span>
                </div>
              </div>
            </div>
          </section>

              {/* TRUSTED PARTNERS */}
          <section className="border-y border-ink/[0.06] bg-white">
            <div className="mx-auto max-w-7xl px-5 pt-10 pb-2">
              <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink/35">Trusted partners &amp; integrations</p>
            </div>
            <div className="overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
              <div className="flex w-max items-center gap-16 partners-marquee">
                <img src="/assets/partner5-removebg-preview.png" alt="GIMAC" className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner3-removebg-preview.png" alt="Cybersource" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner1.png" alt="VIAMERICAS" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner9.png" alt="mitech" className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner2.png" alt="Centiglobe" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner6.png" alt="COMPLY ADVANTAGE" className="h-8 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner4-removebg-preview.png" alt="Thunes" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner7-removebg-preview.png" alt="onfido" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner8.png" alt="Currencycloud" className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner5-removebg-preview.png" alt="GIMAC" className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner3-removebg-preview.png" alt="Cybersource" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner1.png" alt="VIAMERICAS" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner9.png" alt="mitech" className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner2.png" alt="Centiglobe" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner6.png" alt="COMPLY ADVANTAGE" className="h-8 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner4-removebg-preview.png" alt="Thunes" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner7-removebg-preview.png" alt="onfido" className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
                <img src="/assets/partner8.png" alt="Currencycloud" className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition duration-300"/>
              </div>
            </div>
          </section>


          {/* FEATURES */}
          <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
            <div className="reveal max-w-2xl mx-auto text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Why Daremit</span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Everything you need to move money with confidence</h2>
              <p className="mt-4 text-lg text-ink/60">From your first transfer to your thousandth, Daremit keeps it fast, transparent, and secure.</p>
            </div>

            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* card */}
              <div className="reveal group rounded-3xl border border-ink/[0.07] bg-white p-7 hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                <span className="grid place-items-center h-12 w-12 rounded-2xl bg-brand-600 text-white shadow-glow">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
                </span>
                <h3 className="mt-5 text-xl font-bold">Instant delivery</h3>
                <p className="mt-2 text-ink/60">Most transfers land in seconds. Recipients get their money in real time — no waiting days for it to clear.</p>
              </div>

              <div className="reveal group rounded-3xl border border-ink/[0.07] bg-white p-7 hover:shadow-card hover:-translate-y-1 transition-all duration-300" style={{ transitionDelay: ".05s" }}>
                <span className="grid place-items-center h-12 w-12 rounded-2xl bg-accent-500 text-white shadow-glow">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2l8 4v5c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V6l8-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <h3 className="mt-5 text-xl font-bold">Bank-grade security</h3>
                <p className="mt-2 text-ink/60">256-bit encryption, fraud monitoring, and regulated infrastructure protect every transaction, end to end.</p>
              </div>

              <div className="reveal group rounded-3xl border border-ink/[0.07] bg-white p-7 hover:shadow-card hover:-translate-y-1 transition-all duration-300" style={{ transitionDelay: ".1s" }}>
                <span className="grid place-items-center h-12 w-12 rounded-2xl bg-brand-600 text-white shadow-glow">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <h3 className="mt-5 text-xl font-bold">One flat 0.5% fee</h3>
                <p className="mt-2 text-ink/60">No hidden markups, no surprise charges. You see the exact rate and fee before you ever hit send.</p>
              </div>

              <div className="reveal group rounded-3xl border border-ink/[0.07] bg-white p-7 hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                <span className="grid place-items-center h-12 w-12 rounded-2xl bg-accent-500 text-white shadow-glow">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 1018 0 9 9 0 00-18 0z" stroke="currentColor" strokeWidth="2"/><path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <h3 className="mt-5 text-xl font-bold">24/7 support</h3>
                <p className="mt-2 text-ink/60">Real humans, any time zone. Our support team is on hand around the clock whenever you need a hand.</p>
              </div>

              <div className="reveal group rounded-3xl border border-ink/[0.07] bg-white p-7 hover:shadow-card hover:-translate-y-1 transition-all duration-300" style={{ transitionDelay: ".05s" }}>
                <span className="grid place-items-center h-12 w-12 rounded-2xl bg-brand-600 text-white shadow-glow">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 17l5-5 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 8h4v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <h3 className="mt-5 text-xl font-bold">Real-time tracking</h3>
                <p className="mt-2 text-ink/60">Follow every transfer from sent to received with live status updates and instant notifications.</p>
              </div>

              <div className="reveal group rounded-3xl border border-ink/[0.07] bg-white p-7 hover:shadow-card hover:-translate-y-1 transition-all duration-300" style={{ transitionDelay: ".1s" }}>
                <span className="grid place-items-center h-12 w-12 rounded-2xl bg-accent-500 text-white shadow-glow">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M2 7h20M2 12h20M2 17h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="8" cy="7" r="2" fill="#fff"/><circle cx="16" cy="17" r="2" fill="#fff"/></svg>
                </span>
                <h3 className="mt-5 text-xl font-bold">Pay any way</h3>
                <p className="mt-2 text-ink/60">Mobile money, bank transfers, wallets, or agent pickups — choose whatever works best for your recipient.</p>
              </div>
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className="relative bg-ink text-white overflow-hidden">
            <div className="absolute -top-32 right-0 h-[400px] w-[600px] rounded-full bg-brand-600/30 blur-[120px]"></div>
            <div className="absolute bottom-0 left-0 h-[300px] w-[500px] rounded-full bg-accent-500/20 blur-[120px]"></div>

            <div className="relative mx-auto max-w-7xl px-5 py-20 lg:py-28">
              <div className="reveal max-w-2xl text-center mx-auto">
                <span className="text-sm font-bold uppercase tracking-wider text-accent-400">How it works</span>
                <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Send money in three simple steps</h2>
                <p className="mt-4 text-lg text-white/55">Simply sign up, select your recipient, and choose your payment method. It's that easy.</p>
              </div>

              <div className="mt-14 grid md:grid-cols-3 gap-6">
                <div className="reveal relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur p-8">
                  <span className="text-6xl font-black text-white/10">01</span>
                  <h3 className="mt-3 text-xl font-bold">Sign up free</h3>
                  <p className="mt-2 text-white/55">Create your secure Daremit wallet in minutes. Verify once and you're ready to send.</p>
                </div>
                <div className="reveal relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur p-8" style={{ transitionDelay: ".08s" }}>
                  <span className="text-6xl font-black text-white/10">02</span>
                  <h3 className="mt-3 text-xl font-bold">Select your recipient</h3>
                  <p className="mt-2 text-white/55">Add who you're sending to in any of 20+ supported countries. Save them for next time.</p>
                </div>
                <div className="reveal relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur p-8" style={{ transitionDelay: ".16s" }}>
                  <span className="text-6xl font-black text-white/10">03</span>
                  <h3 className="mt-3 text-xl font-bold">Choose how to pay</h3>
                  <p className="mt-2 text-white/55">Pick mobile money, bank, wallet, or agent pickup. Confirm, and it's delivered in seconds.</p>
                </div>
              </div>

              <div className="reveal mt-12 text-center">
                <a href="#cta" className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white text-ink font-semibold hover:bg-brand-50 transition-all hover:-translate-y-0.5">
                  Start your transfer now
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
              </div>
            </div>
          </section>

          {/* COVERAGE */}
                      <section id="coverage" className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="reveal">
                <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Global coverage</span>
                <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Send across 20+ countries, from one wallet</h2>
                <p className="mt-4 text-lg text-ink/60">From Vancouver to Lagos, Amsterdam to Nairobi — Daremit connects senders and families across continents with the same speed and transparency.</p>

                <div className="mt-7 grid grid-cols-3 gap-3 max-w-md">
                  <div className="rounded-2xl border border-ink/[0.07] p-4">
                    <p className="text-2xl font-extrabold text-brand-600">20+</p>
                    <p className="text-sm text-ink/50">Countries</p>
                  </div>
                  <div className="rounded-2xl border border-ink/[0.07] p-4">
                    <p className="text-2xl font-extrabold text-brand-600">3</p>
                    <p className="text-sm text-ink/50">Continents</p>
                  </div>
                  <div className="rounded-2xl border border-ink/[0.07] p-4">
                    <p className="text-2xl font-extrabold text-brand-600">0.5%</p>
                    <p className="text-sm text-ink/50">Flat fee</p>
                  </div>
                </div>
              </div>

              <div className="reveal" style={{ transitionDelay: ".1s" }}>
                <div className="relative rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-8 sm:p-10 text-white shadow-glow overflow-hidden">
                  <div className="absolute inset-0 grid-bg opacity-30"></div>
                  <div className="relative">
                    <p className="text-white/70 text-sm font-medium">Live transfer corridors</p>
                    <div className="mt-5 space-y-3">
                      <div className="flex items-center justify-between rounded-2xl bg-white/10 backdrop-blur px-4 py-3.5">
                        <span className="flex items-center gap-2.5 font-semibold"><img src="https://flagcdn.com/ca.svg" alt="" width="22" height="16" loading="lazy" className="h-4 w-[22px] shrink-0 rounded-sm object-cover ring-1 ring-white/25"/> Canada <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-accent-400 shrink-0"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg> <img src="https://flagcdn.com/ng.svg" alt="" width="22" height="16" loading="lazy" className="h-4 w-[22px] shrink-0 rounded-sm object-cover ring-1 ring-white/25"/> Nigeria</span>
                        <span className="text-xs text-accent-400 font-semibold">~4s</span>
                      </div>
                      <div className="flex items-center justify-between rounded-2xl bg-white/10 backdrop-blur px-4 py-3.5">
                        <span className="flex items-center gap-2.5 font-semibold"><img src="https://flagcdn.com/nl.svg" alt="" width="22" height="16" loading="lazy" className="h-4 w-[22px] shrink-0 rounded-sm object-cover ring-1 ring-white/25"/> Netherlands <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-accent-400 shrink-0"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg> <img src="https://flagcdn.com/ke.svg" alt="" width="22" height="16" loading="lazy" className="h-4 w-[22px] shrink-0 rounded-sm object-cover ring-1 ring-white/25"/> Kenya</span>
                        <span className="text-xs text-accent-400 font-semibold">~6s</span>
                      </div>
                      <div className="flex items-center justify-between rounded-2xl bg-white/10 backdrop-blur px-4 py-3.5">
                        <span className="flex items-center gap-2.5 font-semibold"><img src="https://flagcdn.com/fr.svg" alt="" width="22" height="16" loading="lazy" className="h-4 w-[22px] shrink-0 rounded-sm object-cover ring-1 ring-white/25"/> France <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-accent-400 shrink-0"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg> <img src="https://flagcdn.com/gh.svg" alt="" width="22" height="16" loading="lazy" className="h-4 w-[22px] shrink-0 rounded-sm object-cover ring-1 ring-white/25"/> Ghana</span>
                        <span className="text-xs text-accent-400 font-semibold">~5s</span>
                      </div>
                    </div>
                    <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                      <span className="text-3xl font-extrabold">$70M+</span>
                      <span className="text-sm text-white/60">delivered safely<br/>to beneficiaries</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-brand-50/60 border-y border-ink/[0.06] py-20 lg:py-28">
            <div className="mx-auto max-w-4xl px-5">

              <div className="reveal text-center">
                <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Our Coverage</span>
                <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">One wallet, two directions</h2>
              </div>

              <div className="reveal mt-14" style={{ transitionDelay: ".1s" }}>

                {/* Send from */}
                <div className="text-center">
                  <p className="text-sm font-medium text-ink/50 mb-5">Send from</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/ca.svg" alt="Canada" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Canada</span></div>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/gb.svg" alt="United Kingdom" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">United Kingdom</span></div>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/eu.svg" alt="Europe" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Europe</span></div>
                  </div>
                </div>

                {/* Divider arrow */}
                <div className="flex items-center gap-4 max-w-xs mx-auto mt-8 mb-8">
                  <div className="flex-1 h-px bg-ink/[0.10]"></div>
                  <div className="grid place-items-center h-10 w-10 rounded-full bg-brand-600 shadow-glow shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <div className="flex-1 h-px bg-ink/[0.10]"></div>
                </div>

                {/* Send to */}
                <div className="text-center">
                  <p className="text-sm font-medium text-ink/50 mb-5">Send to</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/ng.svg" alt="Nigeria" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Nigeria</span></div>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/gh.svg" alt="Ghana" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Ghana</span></div>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/sn.svg" alt="Senegal" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Senegal</span></div>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/ke.svg" alt="Kenya" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Kenya</span></div>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/ug.svg" alt="Uganda" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Uganda</span></div>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/tz.svg" alt="Tanzania" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Tanzania</span></div>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/rw.svg" alt="Rwanda" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Rwanda</span></div>
                    <div id="cov-more" style={{ display: "none" }} className="flex flex-wrap justify-center gap-3 w-full">
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/bj.svg" alt="Benin" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Benin</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/bf.svg" alt="Burkina Faso" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Burkina Faso</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/cm.svg" alt="Cameroon" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Cameroon</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/td.svg" alt="Chad" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Chad</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/ci.svg" alt="Ivory Coast" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Ivory Coast</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/gq.svg" alt="Equatorial Guinea" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Equatorial Guinea</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/ga.svg" alt="Gabon" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Gabon</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/gn.svg" alt="Guinea" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Guinea</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/gw.svg" alt="Guinea-Bissau" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Guinea-Bissau</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/cg.svg" alt="Republic of Congo" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Republic of Congo</span></div>
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-ink/[0.08] bg-white px-4 py-2.5 shadow-sm hover:border-brand-200 hover:shadow-card transition"><img src="https://flagcdn.com/tg.svg" alt="Togo" width="24" height="18" loading="lazy" className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"/><span className="font-semibold text-[15px] text-ink whitespace-nowrap">Togo</span></div>
                    </div>
                    <button id="cov-btn" onClick={(event) => {
                      const more = document.getElementById("cov-more");
                      if (more) more.style.display = "flex";
                      event.currentTarget.style.display = "none";
                    }} className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 text-white font-semibold text-sm px-5 py-2.5 hover:bg-brand-700 transition shadow-glow">+11 more</button>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="bg-brand-50/50 border-y border-ink/[0.06]">
            <div className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
              <div className="reveal max-w-2xl mx-auto text-center">
                <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Loved by senders</span>
                <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Trusted by families across the world</h2>
              </div>

              <div className="mt-14 grid md:grid-cols-3 gap-6">
                <figure className="reveal rounded-3xl bg-white border border-ink/[0.07] p-7 shadow-card/50">
                  <div className="flex text-amber-400 mb-4">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg>
                  </div>
                  <blockquote className="text-ink/75 leading-relaxed">"I've been using Daremit for over a year now to send money to my family in Kinshasa. The rates are competitive and it arrives almost instantly."</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-700"></span>
                    <div><p className="font-semibold text-sm">Amani K.</p><p className="text-xs text-ink/50">Sends to DR Congo</p></div>
                  </figcaption>
                </figure>

                <figure className="reveal rounded-3xl bg-white border border-ink/[0.07] p-7 shadow-card/50" style={{ transitionDelay: ".08s" }}>
                  <div className="flex text-amber-400 mb-4">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg>
                  </div>
                  <blockquote className="text-ink/75 leading-relaxed">"As someone who sends money home monthly, I appreciate how transparent Daremit is with their fees. No surprises, ever."</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="h-10 w-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600"></span>
                    <div><p className="font-semibold text-sm">Chidi O.</p><p className="text-xs text-ink/50">Sends to Nigeria</p></div>
                  </figcaption>
                </figure>

                <figure className="reveal rounded-3xl bg-white border border-ink/[0.07] p-7 shadow-card/50" style={{ transitionDelay: ".16s" }}>
                  <div className="flex text-amber-400 mb-4">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z"/></svg>
                  </div>
                  <blockquote className="text-ink/75 leading-relaxed">"The customer support team at Daremit is exceptional. They walked me through my first transfer and answered every question."</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-900"></span>
                    <div><p className="font-semibold text-sm">Fatou D.</p><p className="text-xs text-ink/50">Sends to Senegal</p></div>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="mx-auto max-w-3xl px-5 py-20 lg:py-28">
            <div className="reveal text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-brand-600">FAQs</span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Questions, answered</h2>
            </div>

            <div className="mt-12">
              <FaqAccordion compact firstOpen />
              <div className="reveal mt-8 text-center">
                <a href="/faqs" className="inline-flex items-center justify-center rounded-2xl border border-ink/10 bg-white px-6 py-3 font-semibold text-brand-700 transition hover:border-brand-200 hover:bg-brand-50/50">
                  View all FAQs
                </a>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section id="cta" className="mx-auto max-w-7xl px-5 pb-24">
            <div className="reveal relative overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-7 py-14 sm:px-16 sm:py-20 text-center text-white shadow-glow">
              <div className="absolute inset-0 grid-bg opacity-25"></div>
              <div className="absolute -top-20 -right-10 h-72 w-72 rounded-full bg-accent-500/30 blur-3xl"></div>
              <div className="relative max-w-2xl mx-auto">
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Reliable, secure, cross-border payments</h2>
                <p className="mt-4 text-lg text-white/70">With Daremit, cross-border transfers are made easy. Send and receive money from one secure wallet — start in minutes.</p>
                <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="#" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white text-brand-700 font-semibold hover:bg-brand-50 transition-all hover:-translate-y-0.5">
                    Get started free
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                  <a href="#" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/10 backdrop-blur border border-white/20 font-semibold hover:bg-white/20 transition">
                    Download the app
                  </a>
                </div>
                <p className="mt-5 text-sm text-white/50">No setup fees · Flat 0.5% · 24/7 support</p>
              </div>
            </div>
          </section>
        </main>
    </>
  );
}
