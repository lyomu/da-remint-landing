import { AppDownloadSection } from "@/components/AppDownloadSection";
import { HomeCoverage } from "@/components/home/HomeCoverage";
import { HomeCta } from "@/components/home/HomeCta";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeFeatures } from "@/components/home/HomeFeatures";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeTestimonials } from "@/components/home/HomeTestimonials";
import { PartnerLogoSlider } from "@/components/PartnerLogoSlider";
import { PaymentMethodsMarquee } from "@/components/PaymentMethodsMarquee";

export function LandingContent() {
  return (
    <main>
      <HomeHero />
      <PaymentMethodsMarquee />
      <HomeFeatures />
      <HomeProcess />
      <HomeCoverage />
      <HomeTestimonials />
      <section className="border-y border-ink/[0.06] bg-white">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-2">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink/35">Trusted partners &amp; integrations</p>
        </div>
        <PartnerLogoSlider />
      </section>
      <HomeFaq />
      <AppDownloadSection />
      <HomeCta />
    </main>
  );
}
