"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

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
              <button className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[15px] font-medium text-ink/70 hover:bg-brand-50 transition">
                Eng
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <a href="#" className="hidden sm:inline-flex px-4 py-2 rounded-full border border-ink/15 text-[15px] font-semibold text-ink/80 hover:border-brand-300 hover:text-brand-700 transition">Sign In</a>
              <a href="/#cta" className="inline-flex items-center px-5 py-2.5 rounded-full bg-brand-600 text-white text-[15px] font-semibold shadow-glow hover:bg-brand-700 transition-all hover:-translate-y-0.5">Get Started</a>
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
              <a href="#" className="mt-2 px-3 py-2.5 rounded-xl text-center font-semibold border border-brand-100">Sign In</a>
            </div>
          </div>
        </header>
    </>
  );
}
