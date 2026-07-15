import { LandingContent } from "@/components/LandingContent";
import { SiteShell } from "@/components/SiteShell";

export default function Home() {
  return (
    <SiteShell showAnnouncement>
      <LandingContent />
    </SiteShell>
  );
}
