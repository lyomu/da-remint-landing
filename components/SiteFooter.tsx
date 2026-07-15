import Link from "next/link";
import { legalLinks } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <>
      <footer className="border-t border-white/10 bg-[#071827] text-white">
          <div className="mx-auto max-w-7xl px-5 py-16">
            <div className="grid gap-10 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <Link href="/" className="flex items-center gap-2.5">
                  <img src="/assets/daremit-logo.png" alt="DAREMIT" className="h-9 w-auto" loading="eager"/>
                </Link>
                <p className="mt-4 max-w-sm text-white/62">Reliable, secure, cross-border payments. Send and receive money across 20+ countries from one secure wallet.</p>
                <div className="mt-6 space-y-1 text-sm text-white/58">
                  <p>410 West Georgia Street, Vancouver, Canada</p>
                  <p><a href="mailto:info@daremit.ca" className="hover:text-brand-300">info@daremit.ca</a> - +1 778 900 7002</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm">Company</h4>
                <ul className="mt-4 space-y-2.5 text-sm text-white/58">
                  <li><a href="#" className="hover:text-brand-300">About</a></li>
                  <li><a href="#" className="hover:text-brand-300">Products</a></li>
                  <li><a href="#" className="hover:text-brand-300">Careers</a></li>
                  <li><a href="#" className="hover:text-brand-300">Blog</a></li>
                  <li><Link href="/contact" className="hover:text-brand-300">Talk to us</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-sm">Product</h4>
                <ul className="mt-4 space-y-2.5 text-sm text-white/58">
                  <li><Link href="/personal" className="hover:text-brand-300">Personal</Link></li>
                  <li><Link href="/business" className="hover:text-brand-300">Business</Link></li>
                  <li><Link href="/features" className="hover:text-brand-300">Features</Link></li>
                  <li><Link href="/company" className="hover:text-brand-300">Company</Link></li>
                  <li><Link href="/faqs" className="hover:text-brand-300">FAQs</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-sm">Legal</h4>
                <ul className="mt-4 space-y-2.5 text-sm text-white/58">
                  <li><a href={legalLinks.privacy} className="hover:text-brand-300">Privacy Policy</a></li>
                  <li><a href={legalLinks.terms} className="hover:text-brand-300">Terms &amp; Conditions</a></li>
                  <li><a href={legalLinks.cookies} className="hover:text-brand-300">Cookie Policy</a></li>
                  <li><a href="#" className="hover:text-brand-300">Disclaimer</a></li>
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row">
              <p>Copyright 2026 Daremit. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent-500"></span> All systems operational</span>
                <select className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-white/70 focus:border-brand-300 focus:outline-none">
                  <option>USD</option><option>EUR</option><option>GBP</option><option>NGN</option>
                </select>
              </div>
            </div>
          </div>
        </footer>
    </>
  );
}
