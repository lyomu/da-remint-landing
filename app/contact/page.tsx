import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact Us - Daremit",
  description:
    "Contact Daremit for customer support, office locations, feedback, inquiries, and help with cross-border transfers."
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <ContactPage />
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
