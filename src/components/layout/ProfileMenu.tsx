"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, Settings, UserRound } from "lucide-react";
import type { Role } from "@/types";
import { useDismiss } from "@/hooks/useDismiss";
import { Avatar } from "@/components/ui/Avatar";

export function ProfileMenu({
  role,
  initials,
  accent,
  name,
}: {
  role: Role;
  initials: string;
  accent: string;
  name: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useDismiss(ref, () => setOpen(false), open);

  return (
    <div className="popover-anchor" ref={ref}>
      <button
        type="button"
        className="topbar-avatar"
        aria-label="Account menu"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        <Avatar name={name} initials={initials} accent={accent} size="sm" />
        <ChevronDown className="chev" aria-hidden="true" />
      </button>
      {open ? (
        <div className="popover menu profile-popover" role="menu">
          <div className="profile-head">
            <Avatar name={name} initials={initials} accent={accent} />
            <div className="who">
              <strong>{name}</strong>
              <span>{role === "admin" ? "Administrator" : role === "instructor" ? "Instructor" : "Student"} account</span>
            </div>
          </div>
          <div className="menu-sep" />
          <Link href={`/${role}/profile`} className="menu-item" role="menuitem" onClick={() => setOpen(false)}>
            <UserRound aria-hidden="true" /> Profile
          </Link>
          <Link href={`/${role}/settings`} className="menu-item" role="menuitem" onClick={() => setOpen(false)}>
            <Settings aria-hidden="true" /> Settings
          </Link>
          <div className="menu-sep" />
          <button
            type="button"
            className="menu-item is-danger"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              router.push("/login");
            }}
          >
            <LogOut aria-hidden="true" /> Sign out
          </button>
        </div>
      ) : null}
    </div>
  );
}
