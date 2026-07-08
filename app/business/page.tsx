import type { Metadata } from "next";
import { BusinessPage } from "@/components/BusinessPage";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Business Partners - Daremit",
  description:
    "Partner with Daremit as a Cash Pickup Point or Authorized Agent to offer remittance services, increase foot traffic, and earn commissions."
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <BusinessPage />
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
