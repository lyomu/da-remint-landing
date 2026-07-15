import type { Metadata } from "next";
import { CompanyPage } from "@/components/CompanyPage";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Company - Daremit",
  description:
    "Learn about Daremit, our mission, how we simplify global money transfers, and the services that help customers send and receive money with confidence."
};

export default function Page() {
  return (
    <SiteShell>
      <CompanyPage />
    </SiteShell>
  );
}
