import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import "@/styles/admin.css";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AppShell role="admin">{children}</AppShell>;
}
