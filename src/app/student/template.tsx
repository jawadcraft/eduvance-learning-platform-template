import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout/PageTransition";

export default function StudentTemplate({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
