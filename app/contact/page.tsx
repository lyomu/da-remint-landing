import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Contact Us - Daremit",
  description:
    "Contact Daremit for customer support, office locations, feedback, inquiries, and help with cross-border transfers."
};

export default function Page() {
  return (
    <SiteShell>
      <ContactPage />
    </SiteShell>
  );
}
