"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";

export default function AdminIndexPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/admin/dashboard");
  }, [router]);

  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">
        <ShieldCheck />
      </div>
      <p className="empty-title">Opening the admin console</p>
      <p className="empty-desc">
        If nothing happens,{" "}
        <Link href="/admin/dashboard" style={{ color: "var(--primary)" }}>
          continue to the dashboard
        </Link>
        .
      </p>
    </div>
  );
}
