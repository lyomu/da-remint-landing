import type { Metadata } from "next";
import { BusinessPage } from "@/components/BusinessPage";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Business Partners - Daremit",
  description:
    "Partner with Daremit as a Cash Pickup Point or Authorized Agent to offer remittance services, increase foot traffic, and earn commissions."
};

export default function Page() {
  return (
    <SiteShell>
      <BusinessPage />
    </SiteShell>
  );
}
