import type { Metadata } from "next";
import { PersonalPage } from "@/components/PersonalPage";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Personal Transfers - Daremit",
  description:
    "Send personal remittances with Daremit for family support, education payments, personal expenses, and urgent international transfers."
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PersonalPage />
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
