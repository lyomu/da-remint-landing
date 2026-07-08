import type { Metadata } from "next";
import { FaqsPage } from "@/components/FaqsPage";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "FAQs - Daremit",
  description:
    "Find answers to common questions about sending money with Daremit, transfer times, fees, security, tracking, payment methods, and support."
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <FaqsPage />
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
