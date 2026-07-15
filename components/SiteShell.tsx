import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type SiteShellProps = {
  children: ReactNode;
  showAnnouncement?: boolean;
  className?: string;
};

export function SiteShell({ children, showAnnouncement = false, className }: SiteShellProps) {
  const content = (
    <>
      {showAnnouncement ? <AnnouncementBar /> : null}
      <SiteHeader />
      {children}
      <SiteFooter />
      <ScrollReveal />
    </>
  );

  return className ? <div className={className}>{content}</div> : content;
}
