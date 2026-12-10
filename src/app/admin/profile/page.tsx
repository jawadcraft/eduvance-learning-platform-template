"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  BookOpenCheck,
  CalendarDays,
  Clock,
  KeyRound,
  LifeBuoy,
  MapPin,
  Pencil,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useToastStore } from "@/store/useToastStore";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Overlays";
import { PageHeader } from "@/components/ui/PageHeader";

const permissions = ["Users & roles", "Course approvals", "Payments & refunds", "Content moderation", "Platform settings"];

const activity = [
  { title: "Approved “Designing AI Products”", context: "Course moderation · 2 hours ago", tone: "success" },
  { title: "Refunded invoice EDU-2026-1039", context: "Payments · 4 hours ago", tone: "warning" },
  { title: "Suspended a student account", context: "User management · Yesterday", tone: "danger" },
  { title: "Updated enrollment settings", context: "Platform settings · Yesterday", tone: "primary" },
  { title: "Assigned the Support agent role", context: "Roles & permissions · 2 days ago", tone: "accent" },
];

export default function AdminProfilePage() {
  const push = useToastStore((state) => state.push);
  const [profile, setProfile] = useState({
    name: "Usman Chaudhry",
    headline: "Platform administrator · EDUVANCE",
    bio: "Operations lead for the EDUVANCE platform. I care about clear queues, honest status pages, and making the boring parts of administration disappear.",
    location: "Islamabad, Pakistan",
  });
  const [draft, setDraft] = useState(profile);
  const [open, setOpen] = useState(false);

  return (
    <>
      <PageHeader
        title="My account"
        description="Administrator profile, permissions, and the record of what was changed."
        actions={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setDraft(profile);
                setOpen(true);
              }}
            >
              <Pencil aria-hidden="true" /> Edit profile
            </button>
            <Link className="btn btn-primary" href="/admin/settings">
              <Settings aria-hidden="true" /> Platform settings
            </Link>
          </>
        }
      />

      <section className="profile-band">
        <Avatar initials="UC" accent="#8F6418" size="xl" />
        <div className="profile-band-main">
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <div className="meta">
            <span>
              <MapPin aria-hidden="true" /> {profile.location}
            </span>
            <span>
              <CalendarDays aria-hidden="true" /> Administrator since 2024
            </span>
            <span>
              <ShieldCheck aria-hidden="true" /> Institution admin · EDU Northline
            </span>
          </div>
        </div>
        <span className="badge badge-warning">Administrator</span>
      </section>

      <div className="profile-metrics">
        <div className="profile-metric">
          <span>Actions today</span>
          <strong>14</strong>
          <em>across 6 queues</em>
        </div>
        <div className="profile-metric">
          <span>Approvals handled</span>
          <strong>126</strong>
          <em>this term</em>
        </div>
        <div className="profile-metric">
          <span>Tickets resolved</span>
          <strong>48</strong>
          <em>average 6h response</em>
        </div>
        <div className="profile-metric">
          <span>Permission scope</span>
          <strong>5</strong>
          <em>admin capabilities</em>
        </div>
      </div>

      <div className="split-main-aside" style={{ marginTop: "var(--space-4)" }}>
        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">About</h2>
              <button type="button" className="section-link" onClick={() => { setDraft(profile); setOpen(true); }}>
                Edit
              </button>
            </div>
            <div className="card-body">
              <p className="profile-about">{profile.bio}</p>
              <p className="profile-about" style={{ color: "var(--ink-3)" }}>
                Reachable in the admin console and by email during PKT business hours.
              </p>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Permission scope</h2>
              <Link className="section-link" href="/admin/roles">
                Role matrix →
              </Link>
            </div>
            <div className="card-body">
              <div className="interest-list">
                {permissions.map((permission) => (
                  <span className="interest-chip is-active" key={permission}>
                    <ShieldCheck size={11} aria-hidden="true" /> {permission}
                  </span>
                ))}
              </div>
              <p className="hint" style={{ marginTop: 10 }}>
                Full administrator role. Every action is written to the audit log in production.
              </p>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Recent admin activity</h2>
              <span className="badge badge-neutral">This week</span>
            </div>
            <div className="card-body">
              {activity.map((item) => (
                <div className="activity-mini" key={item.title}>
                  <span className="feed-glyph" data-tone={item.tone} aria-hidden="true">
                    <Activity />
                  </span>
                  <div>
                    <p>
                      <strong>{item.title}</strong>
                    </p>
                    <time>{item.context}</time>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Account</h2>
            </div>
            <div className="card-body" style={{ fontSize: 12, color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="row-between">
                <span>Email</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>usman.chaudhry@eduvance.example</strong>
              </div>
              <div className="row-between">
                <span>Role</span>
                <span className="badge badge-warning">Administrator</span>
              </div>
              <div className="row-between">
                <span>Institution</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>EDU Northline</strong>
              </div>
              <div className="row-between">
                <span>Timezone</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Asia/Karachi</strong>
              </div>
              <div className="row-between">
                <span>Last sign-in</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Today, 08:12</strong>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Security</h2>
            </div>
            <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="row-between" style={{ fontSize: 12 }}>
                <span style={{ display: "flex", gap: 6, alignItems: "center", color: "var(--ink-2)" }}>
                  <KeyRound size={13} aria-hidden="true" /> Two-factor
                </span>
                <span className="badge badge-success">Enabled</span>
              </div>
              <div className="row-between" style={{ fontSize: 12 }}>
                <span style={{ display: "flex", gap: 6, alignItems: "center", color: "var(--ink-2)" }}>
                  <Clock size={13} aria-hidden="true" /> Password changed
                </span>
                <span style={{ color: "var(--ink-3)", fontSize: 11 }}>32 days ago</span>
              </div>
              <Link className="btn btn-secondary btn-sm" href="/admin/settings">
                Open security settings
              </Link>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Queues I watch</h2>
            </div>
            <div className="card-body">
              {[
                { label: "Course approvals", value: 5, href: "/admin/courses", icon: BookOpenCheck },
                { label: "Support tickets", value: 3, href: "/admin/support", icon: LifeBuoy },
                { label: "User reports", value: 2, href: "/admin/users", icon: Users },
              ].map((queue) => {
                const Icon = queue.icon;
                return (
                  <Link className="list-row" href={queue.href} key={queue.label}>
                    <span className="feed-glyph" data-tone="warning">
                      <Icon aria-hidden="true" />
                    </span>
                    <div className="grow">
                      <div className="row-title">{queue.label}</div>
                      <div className="row-sub">{queue.value} waiting</div>
                    </div>
                    <span className="badge badge-warning">{queue.value}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Edit administrator profile"
        description="Visible to other administrators in the console."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (draft.name.trim().length < 2) {
                  push({ tone: "warning", title: "A name would help" });
                  return;
                }
                setProfile(draft);
                setOpen(false);
                push({ tone: "success", title: "Profile updated" });
              }}
            >
              Save profile
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="field-row">
            <div className="field">
              <label className="label" htmlFor="ap-name">Name</label>
              <input id="ap-name" className="input" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
            </div>
            <div className="field">
              <label className="label" htmlFor="ap-location">Location</label>
              <input id="ap-location" className="input" value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="label" htmlFor="ap-headline">Headline</label>
            <input id="ap-headline" className="input" value={draft.headline} onChange={(event) => setDraft({ ...draft, headline: event.target.value })} />
          </div>
          <div className="field">
            <label className="label" htmlFor="ap-bio">Bio</label>
            <textarea id="ap-bio" className="textarea" value={draft.bio} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} />
          </div>
        </div>
      </Modal>
    </>
  );
}
