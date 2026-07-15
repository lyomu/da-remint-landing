import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/icons/ArrowIcon";

type ActionLinkVariant = "primary" | "secondary" | "light" | "lightInk" | "glass";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ActionLinkVariant;
  showArrow?: boolean;
  className?: string;
};

const variantClasses: Record<ActionLinkVariant, string> = {
  primary: "bg-brand-600 text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand-700",
  secondary: "border border-ink/10 bg-white text-ink transition hover:border-brand-200 hover:bg-brand-50/50",
  light: "bg-white text-brand-700 transition-all hover:-translate-y-0.5 hover:bg-brand-50",
  lightInk: "bg-white text-ink transition-all hover:-translate-y-0.5 hover:bg-brand-50",
  glass: "border border-white/20 bg-white/10 font-semibold backdrop-blur transition hover:bg-white/20"
};

export function ActionLink({ href, children, variant = "primary", showArrow = false, className = "" }: ActionLinkProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 font-semibold ${variantClasses[variant]} ${className}`;
  const content = (
    <>
      {children}
      {showArrow ? <ArrowIcon /> : null}
    </>
  );

  if (href.startsWith("/")) {
    return <Link href={href} className={classes}>{content}</Link>;
  }

  return <a href={href} className={classes}>{content}</a>;
}
