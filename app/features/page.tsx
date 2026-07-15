import type { Metadata } from "next";
import { FeaturesPage } from "@/components/FeaturesPage";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Features - Daremit",
  description:
    "Explore Daremit features for fast transfers, transparent fees, secure wallets, flexible payouts, live tracking, and human support."
};

export default function Page() {
  return (
    <SiteShell showAnnouncement>
      <FeaturesPage />
    </SiteShell>
  );
}
