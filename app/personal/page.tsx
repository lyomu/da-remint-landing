import type { Metadata } from "next";
import { PersonalPage } from "@/components/PersonalPage";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Personal Transfers - Daremit",
  description:
    "Send personal remittances with Daremit for family support, education payments, personal expenses, and urgent international transfers."
};

export default function Page() {
  return (
    <SiteShell>
      <PersonalPage />
    </SiteShell>
  );
}
