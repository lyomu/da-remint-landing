import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { LandingContent } from "@/components/LandingContent";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Daremit - Open Sans Preview",
  description: "A typography preview of the Daremit landing page using Open Sans."
};

export default function OpenSansHome() {
  return (
    <div className="font-open-sans">
      <AnnouncementBar />
      <SiteHeader />
      <LandingContent />
      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
