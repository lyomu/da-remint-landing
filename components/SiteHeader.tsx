"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { languages, type LanguageCode, useGoogleTranslate } from "@/components/hooks/useGoogleTranslate";
import { navLinks, signInUrl, signUpUrl } from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const { language, selectLanguage } = useGoogleTranslate();
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const currentLanguage = languages.find((option) => option.code === language) ?? languages[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!languageMenuRef.current?.contains(event.target as Node)) setLanguageMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLanguageMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const changeLanguage = (code: LanguageCode) => {
    setLanguageMenuOpen(false);
    selectLanguage(code);
  };
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header id="navpill-wrap" className="sticky top-0 z-50 px-4 pt-3">
      <nav id="navpill" className={`relative mx-auto max-w-7xl h-16 pl-4 pr-3 sm:pl-6 flex items-center rounded-full bg-white ring-1 ring-ink/[0.05] shadow-[0_10px_40px_-14px_rgba(11,16,49,0.28)] transition-shadow duration-300 ${scrolled ? "!shadow-[0_16px_50px_-14px_rgba(11,16,49,0.4)]" : ""}`}>
        <Link href="/" className="flex items-center gap-2.5 shrink-0 z-10">
          <img src="/assets/daremit-logo.png" alt="DAREMIT" className="h-9 w-auto" loading="eager" />
        </Link>

        <div className="hidden lg:flex items-center gap-1 text-[15px] font-medium text-ink/70 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={`px-3.5 py-2 rounded-lg transition hover:bg-brand-50 hover:text-brand-700 ${isActive(link.href) ? "text-brand-600 font-bold" : ""}`}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 ml-auto z-10">
          <div ref={languageMenuRef} className="relative hidden sm:block">
            <button type="button" onClick={() => setLanguageMenuOpen((open) => !open)} className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] font-medium text-ink/70 transition hover:bg-brand-50" aria-label="Select language" aria-expanded={languageMenuOpen} aria-haspopup="menu">
              {currentLanguage.shortLabel}
              <svg className={`transition-transform ${languageMenuOpen ? "rotate-180" : ""}`} width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            {languageMenuOpen ? (
              <div className="absolute right-0 top-full mt-2 min-w-36 overflow-hidden rounded-2xl border border-ink/10 bg-white p-1.5 shadow-card" role="menu">
                {languages.map((option) => (
                  <button key={option.code} type="button" onClick={() => changeLanguage(option.code)} className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition hover:bg-brand-50 ${language === option.code ? "bg-brand-50 text-brand-700" : "text-ink/70"}`} role="menuitem">
                    {option.label}
                    {language === option.code ? <span className="text-brand-600">✓</span> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <a href={signInUrl} className="hidden sm:inline-flex px-4 py-2 rounded-full border border-ink/15 text-[15px] font-semibold text-ink/80 hover:border-brand-300 hover:text-brand-700 transition">Sign In</a>
          <a href={signUpUrl} className="inline-flex items-center px-5 py-2.5 rounded-full bg-brand-600 text-white text-[15px] font-semibold shadow-glow hover:bg-brand-700 transition-all hover:-translate-y-0.5">Get Started</a>
          <button id="menuBtn" type="button" onClick={() => setMobileMenuOpen((open) => !open)} className="lg:hidden grid place-items-center h-10 w-10 rounded-full hover:bg-brand-50 transition" aria-label="Menu" aria-expanded={mobileMenuOpen} aria-controls="mobileMenu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </nav>

      <div id="mobileMenu" className={`lg:hidden mx-auto max-w-7xl mt-2 rounded-3xl bg-white ring-1 ring-ink/[0.05] shadow-card px-3 py-3 ${mobileMenuOpen ? "" : "hidden"}`}>
        <div className="flex flex-col gap-1 text-[15px] font-medium">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className={`px-3 py-2.5 rounded-xl hover:bg-brand-50 ${isActive(link.href) ? "bg-brand-50 text-brand-700 font-bold" : ""}`}>
              {link.label}
            </Link>
          ))}
          <label className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-brand-100 px-3 py-2.5 sm:hidden">
            <span>Language</span>
            <select value={language} onChange={(event) => changeLanguage(event.target.value as LanguageCode)} className="rounded-lg bg-brand-50 px-2.5 py-1.5 text-sm font-semibold text-brand-700 outline-none" aria-label="Select language">
              {languages.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
            </select>
          </label>
          <a href={signInUrl} className="mt-2 px-3 py-2.5 rounded-xl text-center font-semibold border border-brand-100">Sign In</a>
        </div>
      </div>
      <div id="google_translate_element" className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden="true" />
    </header>
  );
}
