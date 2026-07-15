"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const signInUrl = "https://console.orion.dadanadagroup.com/?service=da-remit";
const signUpUrl = "https://console.orion.dadanadagroup.com/signup";

const languages = [
  { code: "en", shortLabel: "Eng", label: "English" },
  { code: "fr", shortLabel: "Fra", label: "Français" }
] as const;

type LanguageCode = (typeof languages)[number]["code"];

type GoogleTranslateConstructor = new (
  options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
  elementId: string
) => unknown;

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: GoogleTranslateConstructor;
      };
    };
  }
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/personal", label: "Personal" },
  { href: "/business", label: "Business" },
  { href: "/company", label: "Company" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact Us" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);

  const currentLanguage = languages.find((option) => option.code === language) ?? languages[0];

  useEffect(() => {
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const navpill = document.getElementById("navpill");

    const toggleMenu = () => mobileMenu?.classList.toggle("hidden");
    const closeMenu = () => mobileMenu?.classList.add("hidden");
    const onScroll = () => {
      navpill?.classList.toggle("!shadow-[0_16px_50px_-14px_rgba(11,16,49,0.4)]", window.scrollY > 8);
    };

    menuBtn?.addEventListener("click", toggleMenu);
    mobileMenu?.querySelectorAll("a").forEach((anchor) => anchor.addEventListener("click", closeMenu));
    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => {
      menuBtn?.removeEventListener("click", toggleMenu);
      mobileMenu?.querySelectorAll("a").forEach((anchor) => anchor.removeEventListener("click", closeMenu));
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("daremit-language");
    if (savedLanguage === "en" || savedLanguage === "fr") {
      setLanguage(savedLanguage);
      document.documentElement.lang = savedLanguage;
    }

    const initializeGoogleTranslate = () => {
      const TranslateElement = window.google?.translate?.TranslateElement;
      const container = document.getElementById("google_translate_element");

      if (TranslateElement && container && !container.querySelector("select")) {
        new TranslateElement(
          { pageLanguage: "en", includedLanguages: "en,fr", autoDisplay: false },
          "google_translate_element"
        );
      }
    };

    window.googleTranslateElementInit = initializeGoogleTranslate;

    if (window.google?.translate?.TranslateElement) {
      initializeGoogleTranslate();
    } else if (!document.querySelector('script[data-daremit-translate="true"]')) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.dataset.daremitTranslate = "true";
      document.body.appendChild(script);
    }

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!languageMenuRef.current?.contains(event.target as Node)) {
        setLanguageMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLanguageMenuOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const selectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setLanguageMenuOpen(false);
    window.localStorage.setItem("daremit-language", code);
    document.documentElement.lang = code;

    if (code === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
      window.location.reload();
      return;
    }

    const translateSelect = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (translateSelect) {
      translateSelect.value = code;
      translateSelect.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }

    document.cookie = `googtrans=/en/${code}; path=/; SameSite=Lax`;
    window.location.reload();
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header id="navpill-wrap" className="sticky top-0 z-50 px-4 pt-3">
          <nav id="navpill" className="relative mx-auto max-w-7xl h-16 pl-4 pr-3 sm:pl-6 flex items-center rounded-full bg-white ring-1 ring-ink/[0.05] shadow-[0_10px_40px_-14px_rgba(11,16,49,0.28)] transition-shadow duration-300">
            {/* logo */}
            <a href="/" className="flex items-center gap-2.5 shrink-0 z-10">
              <img src="/assets/daremit-logo.png" alt="DAREMIT" className="h-9 w-auto" loading="eager"/>
            </a>

            {/* centered links */}
            <div className="hidden lg:flex items-center gap-1 text-[15px] font-medium text-ink/70 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg transition hover:bg-brand-50 hover:text-brand-700 ${
                    isActive(link.href) ? "text-brand-600 font-bold" : ""
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 ml-auto z-10">
              <div ref={languageMenuRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setLanguageMenuOpen((open) => !open)}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] font-medium text-ink/70 transition hover:bg-brand-50"
                  aria-label="Select language"
                  aria-expanded={languageMenuOpen}
                  aria-haspopup="menu"
                >
                  {currentLanguage.shortLabel}
                  <svg className={`transition-transform ${languageMenuOpen ? "rotate-180" : ""}`} width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                {languageMenuOpen ? (
                  <div className="absolute right-0 top-full mt-2 min-w-36 overflow-hidden rounded-2xl border border-ink/10 bg-white p-1.5 shadow-card" role="menu">
                    {languages.map((option) => (
                      <button
                        key={option.code}
                        type="button"
                        onClick={() => selectLanguage(option.code)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition hover:bg-brand-50 ${language === option.code ? "bg-brand-50 text-brand-700" : "text-ink/70"}`}
                        role="menuitem"
                      >
                        {option.label}
                        {language === option.code ? <span className="text-brand-600">✓</span> : null}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
              <a href={signInUrl} className="hidden sm:inline-flex px-4 py-2 rounded-full border border-ink/15 text-[15px] font-semibold text-ink/80 hover:border-brand-300 hover:text-brand-700 transition">Sign In</a>
              <a href={signUpUrl} className="inline-flex items-center px-5 py-2.5 rounded-full bg-brand-600 text-white text-[15px] font-semibold shadow-glow hover:bg-brand-700 transition-all hover:-translate-y-0.5">Get Started</a>
              <button id="menuBtn" className="lg:hidden grid place-items-center h-10 w-10 rounded-full hover:bg-brand-50 transition" aria-label="Menu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              </button>
            </div>
          </nav>

          {/* mobile menu */}
          <div id="mobileMenu" className="lg:hidden hidden mx-auto max-w-7xl mt-2 rounded-3xl bg-white ring-1 ring-ink/[0.05] shadow-card px-3 py-3">
            <div className="flex flex-col gap-1 text-[15px] font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2.5 rounded-xl hover:bg-brand-50 ${isActive(link.href) ? "bg-brand-50 text-brand-700 font-bold" : ""}`}
                >
                  {link.label}
                </a>
              ))}
              <label className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-brand-100 px-3 py-2.5 sm:hidden">
                <span>Language</span>
                <select
                  value={language}
                  onChange={(event) => selectLanguage(event.target.value as LanguageCode)}
                  className="rounded-lg bg-brand-50 px-2.5 py-1.5 text-sm font-semibold text-brand-700 outline-none"
                  aria-label="Select language"
                >
                  {languages.map((option) => (
                    <option key={option.code} value={option.code}>{option.label}</option>
                  ))}
                </select>
              </label>
              <a href={signInUrl} className="mt-2 px-3 py-2.5 rounded-xl text-center font-semibold border border-brand-100">Sign In</a>
            </div>
          </div>
          <div id="google_translate_element" className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden="true" />
        </header>
    </>
  );
}
