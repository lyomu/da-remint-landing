import type { Metadata } from "next";
import { FaqsPage } from "@/components/FaqsPage";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "FAQs - Daremit",
  description:
    "Find answers to common questions about sending money with Daremit, transfer times, fees, security, tracking, payment methods, and support."
};

export default function Page() {
  return (
    <SiteShell>
      <FaqsPage />
    </SiteShell>
  );
}
