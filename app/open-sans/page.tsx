import type { Metadata } from "next";
import { LandingContent } from "@/components/LandingContent";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Daremit - Open Sans Preview",
  description: "A typography preview of the Daremit landing page using Open Sans."
};

export default function OpenSansHome() {
  return (
    <SiteShell showAnnouncement className="font-open-sans">
      <LandingContent />
    </SiteShell>
  );
}
