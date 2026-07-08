import { AnnouncementBar } from "@/components/AnnouncementBar";
import { LandingContent } from "@/components/LandingContent";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <LandingContent />
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
