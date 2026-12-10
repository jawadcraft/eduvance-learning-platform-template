import type { ReactNode } from "react";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { ScrollReveal } from "@/components/marketing/ScrollReveal";
import "@/styles/marketing.css";
import "@/styles/public-pages.css";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="marketing-shell">
      <MarketingHeader />
      <main id="main">{children}</main>
      <ScrollReveal />
      <MarketingFooter />
    </div>
  );
}
