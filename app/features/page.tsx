import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { FeaturesPage } from "@/components/FeaturesPage";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Features - Daremit",
  description:
    "Explore Daremit features for fast transfers, transparent fees, secure wallets, flexible payouts, live tracking, and human support."
};

export default function Page() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <FeaturesPage />
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
