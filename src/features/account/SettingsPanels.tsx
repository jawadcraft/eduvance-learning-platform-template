"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Download,
  LockKeyhole,
  Monitor,
  Moon,
  ShieldCheck,
  Sun,
  Trash2,
} from "lucide-react";
import type { Role } from "@/types";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useToastStore } from "@/store/useToastStore";
import { Tabs } from "@/components/ui/Tabs";
import { Modal } from "@/components/ui/Overlays";
import { Avatar } from "@/components/ui/Avatar";
import { FormError, PasswordField } from "@/features/auth/fields";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

const profiles: Record<Role, { name: string; email: string; initials: string; accent: string; headline: string; roleLabel: string }> = {
  student: {
    name: "Ayesha Khan",
    email: "ayesha.khan@example.com",
    initials: "AK",
    accent: "#235C46",
    headline: "Product designer · learning in public",
    roleLabel: "Student account",
  },
  instructor: {
    name: "Zara Siddiqui",
    email: "zara.siddiqui@eduvance.pk",
    initials: "ZS",
    accent: "#235C46",
    headline: "Design systems lead · instructor",
    roleLabel: "Instructor account",
  },
  admin: {
    name: "Usman Chaudhry",
    email: "usman.chaudhry@eduvance.pk",
    initials: "UC",
    accent: "#8F6418",
    headline: "Platform administrator",
    roleLabel: "Administrator account",
  },
};

const planCopy: Record<Role, { label: string; detail: string; href: string; cta: string }> = {
  student: { label: "EDUVANCE Plus", detail: `Renews Jan 4, 2027 · ${formatCurrency(24)} / month`, href: "/pricing", cta: "Manage plan" },
  instructor: { label: "Creator account", detail: "80% revenue share · next payout Dec 15", href: "/instructor/earnings", cta: "Open earnings" },
  admin: { label: "Institution admin", detail: "EDU Northline · 240 licensed seats", href: "/admin/settings", cta: "Platform settings" },
};

const accountSchema = z.object({
  displayName: z.string().min(2, "Tell us your name"),
  email: z.email("Enter a valid email"),
  headline: z.string().min(4, "A short headline helps"),
  timezone: z.string(),
  bio: z.string().max(240, "Keep it under 240 characters").optional(),
});
type AccountValues = z.infer<typeof accountSchema>;

const passwordSchema = z
  .object({
    current: z.string().min(8, "At least 8 characters"),
    next: z.string().min(8, "At least 8 characters"),
    confirm: z.string(),
  })
  .refine((values) => values.next === values.confirm, { message: "Passwords do not match", path: ["confirm"] });
type PasswordValues = z.infer<typeof passwordSchema>;

interface Preferences {
  emailUpdates: boolean;
  assignmentReminders: boolean;
  quizResults: boolean;
  liveReminders: boolean;
  productNews: boolean;
  securityAlerts: boolean;
  publicProfile: boolean;
  showActivity: boolean;
  allowMessages: boolean;
  twoFactor: boolean;
  reduceMotion: boolean;
}

const defaultPreferences: Preferences = {
  emailUpdates: true,
  assignmentReminders: true,
  quizResults: true,
  liveReminders: true,
  productNews: false,
  securityAlerts: true,
  publicProfile: true,
  showActivity: true,
  allowMessages: true,
  twoFactor: false,
  reduceMotion: false,
};

function PrefRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="pref-row">
      <div>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
      <span className="switch">
        <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} aria-label={title} />
      </span>
    </div>
  );
}

export function SettingsPanels({ role }: { role: Role }) {
  const profile = profiles[role];
  const plan = planCopy[role];
  const router = useRouter();
  const [tab, setTab] = useState("account");
  const { setTheme } = useTheme();
  const push = useToastStore((state) => state.push);
  const [prefs, setPrefs] = useState<Preferences>(defaultPreferences);
  const [themeMode, setThemeMode] = useState<"light" | "dark" | "system">("system");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteText, setDeleteText] = useState("");
  const [sessions, setSessions] = useState([
    { id: "s1", device: "Chrome · Windows", place: "Lahore, PK", current: true, time: "Active now" },
    { id: "s2", device: "Safari · iPhone", place: "Lahore, PK", current: false, time: "2 hours ago" },
    { id: "s3", device: "Firefox · macOS", place: "Karachi, PK", current: false, time: "3 days ago" },
  ]);

  const accountForm = useForm<AccountValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      displayName: profile.name,
      email: profile.email,
      headline: profile.headline,
      timezone: "Asia/Karachi",
      bio: "",
    },
  });
  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { current: "", next: "", confirm: "" },
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("eduvance-preferences");
      if (raw) setPrefs((current) => ({ ...current, ...(JSON.parse(raw) as Partial<Preferences>) }));
      const storedTheme = localStorage.getItem("eduvance-theme");
      setThemeMode(storedTheme === "light" || storedTheme === "dark" ? storedTheme : "system");
      if (localStorage.getItem("eduvance-reduce-motion") === "1") {
        document.documentElement.classList.add("reduce-motion");
        setPrefs((current) => ({ ...current, reduceMotion: true }));
      }
    } catch {
      // storage unavailable · defaults are fine
    }
  }, []);

  const updatePref = (key: keyof Preferences, value: boolean) => {
    setPrefs((current) => {
      const next = { ...current, [key]: value };
      try {
        localStorage.setItem("eduvance-preferences", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    if (key === "reduceMotion") {
      document.documentElement.classList.toggle("reduce-motion", value);
      try {
        localStorage.setItem("eduvance-reduce-motion", value ? "1" : "0");
      } catch {
        // ignore
      }
    }
  };

  const chooseTheme = (mode: "light" | "dark" | "system") => {
    setThemeMode(mode);
    if (mode === "system") {
      const next = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      setTheme(next);
      try {
        localStorage.removeItem("eduvance-theme");
      } catch {
        // ignore
      }
    } else {
      setTheme(mode);
    }
  };

  const saveAccount = async (values: AccountValues) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    push({ tone: "success", title: "Profile updated", description: `${values.displayName} · ${values.email}` });
  };

  const savePassword = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    passwordForm.reset();
    push({ tone: "success", title: "Password updated · demo", description: "Nothing was stored or transmitted." });
  };

  const themeOptions = [
    { value: "light", label: "Light", desc: "Paper and ink", icon: Sun },
    { value: "dark", label: "Dark", desc: "Ink and lamplight", icon: Moon },
    { value: "system", label: "System", desc: "Follow the device", icon: Monitor },
  ] as const;

  return (
    <>
      <section className="settings-head">
        <Avatar initials={profile.initials} accent={profile.accent} size="xl" />
        <div style={{ minWidth: 0 }}>
          <h1>{profile.name}</h1>
          <p>
            {profile.email} · {profile.roleLabel}
          </p>
        </div>
        <span className="badge badge-primary">{plan.label}</span>
      </section>

      <Tabs
        ariaLabel="Settings sections"
        value={tab}
        onChange={setTab}
        items={[
          { value: "account", label: "Account" },
          { value: "notifications", label: "Notifications" },
          { value: "privacy", label: "Privacy" },
          { value: "security", label: "Security" },
          { value: "appearance", label: "Appearance" },
        ]}
      />

      <div className="settings-panel">
        {tab === "account" ? (
          <div className="settings-split">
            <div>
              <h2 className="settings-title">Account details</h2>
              <p className="settings-sub">This information appears on your profile and certificates.</p>
              <form className="stack" style={{ marginTop: 18 }} onSubmit={accountForm.handleSubmit(saveAccount)} noValidate>
                <div className="field-row">
                  <div className="field">
                    <label className="label" htmlFor="set-name">Display name</label>
                    <input id="set-name" className="input" {...accountForm.register("displayName")} aria-invalid={Boolean(accountForm.formState.errors.displayName)} />
                    <FormError>{accountForm.formState.errors.displayName?.message}</FormError>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="set-email">Email</label>
                    <input id="set-email" type="email" className="input" {...accountForm.register("email")} aria-invalid={Boolean(accountForm.formState.errors.email)} />
                    <FormError>{accountForm.formState.errors.email?.message}</FormError>
                  </div>
                </div>
                <div className="field-row">
                  <div className="field">
                    <label className="label" htmlFor="set-headline">Headline</label>
                    <input id="set-headline" className="input" {...accountForm.register("headline")} aria-invalid={Boolean(accountForm.formState.errors.headline)} />
                    <FormError>{accountForm.formState.errors.headline?.message}</FormError>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="set-tz">Timezone</label>
                    <select id="set-tz" className="select" {...accountForm.register("timezone")}>
                      <option value="Asia/Karachi">Asia/Karachi · PKT</option>
                      <option value="Europe/London">Europe/London · GMT</option>
                      <option value="America/New_York">America/New York · EST</option>
                      <option value="Asia/Kolkata">Asia/Kolkata · IST</option>
                      <option value="America/Los_Angeles">America/Los Angeles · PST</option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label className="label" htmlFor="set-bio">
                    Short bio <span className="optional">(optional)</span>
                  </label>
                  <textarea id="set-bio" className="textarea" style={{ minHeight: 86 }} {...accountForm.register("bio")} aria-invalid={Boolean(accountForm.formState.errors.bio)} />
                  <FormError>{accountForm.formState.errors.bio?.message}</FormError>
                </div>
                <div className="row-between">
                  <p className="hint">Changes are simulated in this demo.</p>
                  <button className="btn btn-primary" type="submit" disabled={accountForm.formState.isSubmitting}>
                    {accountForm.formState.isSubmitting ? <span className="btn-spinner" aria-hidden="true" /> : null}
                    Save changes
                  </button>
                </div>
              </form>
            </div>

            <aside className="stack">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Your plan</h3>
                </div>
                <div className="card-body">
                  <p style={{ fontSize: 14, fontWeight: 600 }}>{plan.label}</p>
                  <p style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>{plan.detail}</p>
                  <Link className="btn btn-secondary btn-sm btn-block" href={plan.href} style={{ marginTop: 12 }}>
                    {plan.cta}
                  </Link>
                </div>
              </div>
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Profile photo</h3>
                </div>
                <div className="card-body" style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <Avatar initials={profile.initials} accent={profile.accent} size="lg" />
                  <div style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.5 }}>
                    Generated from your initials. Photo uploads are disabled in this demo.
                  </div>
                </div>
              </div>
            </aside>
          </div>
        ) : null}

        {tab === "notifications" ? (
          <div className="settings-narrow">
            <h2 className="settings-title">Notifications</h2>
            <p className="settings-sub">Choose what deserves your attention. Changes save immediately in this browser.</p>
            <p className="pref-group-label">Learning</p>
            <PrefRow title="Assignment reminders" description="A note 48 hours before a deadline, and again on the day." checked={prefs.assignmentReminders} onChange={(value) => updatePref("assignmentReminders", value)} />
            <PrefRow title="Quiz and exam results" description="When a score is recorded or an attempt becomes available." checked={prefs.quizResults} onChange={(value) => updatePref("quizResults", value)} />
            <PrefRow title="Live class reminders" description="Fifteen minutes before a scheduled session." checked={prefs.liveReminders} onChange={(value) => updatePref("liveReminders", value)} />
            <p className="pref-group-label">Account</p>
            <PrefRow title="Email updates" description="Course announcements and instructor messages by email." checked={prefs.emailUpdates} onChange={(value) => updatePref("emailUpdates", value)} />
            <PrefRow title="Security alerts" description="Sign-ins from new devices and password changes. Recommended." checked={prefs.securityAlerts} onChange={(value) => updatePref("securityAlerts", value)} />
            <PrefRow title="Product news" description="Occasional notes about new courses and features. No more than monthly." checked={prefs.productNews} onChange={(value) => updatePref("productNews", value)} />
          </div>
        ) : null}

        {tab === "privacy" ? (
          <div className="settings-narrow">
            <h2 className="settings-title">Privacy</h2>
            <p className="settings-sub">You decide what other learners and instructors can see.</p>
            <PrefRow title="Public profile" description="Let others find your profile and the courses you have completed." checked={prefs.publicProfile} onChange={(value) => updatePref("publicProfile", value)} />
            <PrefRow title="Show learning activity" description="Display your streak and recent lessons on your profile." checked={prefs.showActivity} onChange={(value) => updatePref("showActivity", value)} />
            <PrefRow title="Allow direct messages" description="Instructors and study groups can start a conversation with you." checked={prefs.allowMessages} onChange={(value) => updatePref("allowMessages", value)} />

            <p className="pref-group-label">Your data</p>
            <div className="panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div className="row-between">
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>Download my data</p>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 1 }}>Profile, preferences, and the demo learning record as JSON.</p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    const payload = {
                      profile: { name: profile.name, email: profile.email, role },
                      preferences: prefs,
                      exportedAt: new Date().toISOString(),
                      note: "EDUVANCE demo export",
                    };
                    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = "eduvance-my-data.json";
                    link.click();
                    URL.revokeObjectURL(url);
                    push({ tone: "success", title: "Data exported", description: "JSON downloaded." });
                  }}
                >
                  <Download aria-hidden="true" /> Download
                </button>
              </div>
              <div className="row-between">
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>Clear local demo data</p>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 1 }}>Resets your enrolled courses, notes, and saved state in this browser.</p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    localStorage.removeItem("eduvance-store");
                    push({ tone: "info", title: "Local learning data cleared", description: "Reload to see the default state." });
                  }}
                >
                  Clear
                </button>
              </div>
              <div className="row-between">
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "var(--danger)" }}>Delete account</p>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 1 }}>This removes your profile and learning record from this browser.</p>
                </div>
                <button type="button" className="btn btn-danger-soft btn-sm" onClick={() => setDeleteOpen(true)}>
                  <Trash2 aria-hidden="true" /> Delete
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {tab === "security" ? (
          <div className="settings-narrow">
            <h2 className="settings-title">Security</h2>
            <p className="settings-sub">Passwords, second factors, and the devices using your account.</p>

            <form className="stack" style={{ marginTop: 18 }} onSubmit={passwordForm.handleSubmit(savePassword)} noValidate>
              <PasswordField id="sec-current" label="Current password" registration={passwordForm.register("current")} error={passwordForm.formState.errors.current?.message} />
              <div className="field-row">
                <PasswordField id="sec-next" label="New password" registration={passwordForm.register("next")} error={passwordForm.formState.errors.next?.message} autoComplete="new-password" />
                <PasswordField id="sec-confirm" label="Confirm new password" registration={passwordForm.register("confirm")} error={passwordForm.formState.errors.confirm?.message} autoComplete="new-password" />
              </div>
              <div className="row-between">
                <p className="hint">A passphrase beats a symbol soup.</p>
                <button className="btn btn-primary" type="submit" disabled={passwordForm.formState.isSubmitting}>
                  {passwordForm.formState.isSubmitting ? <span className="btn-spinner" aria-hidden="true" /> : null}
                  Update password
                </button>
              </div>
            </form>

            <p className="pref-group-label">Second factor</p>
            <PrefRow title="Two-factor authentication" description="Require a code from your authenticator app when signing in. Recovery codes are shown once." checked={prefs.twoFactor} onChange={(value) => updatePref("twoFactor", value)} />

            <p className="pref-group-label">Active sessions</p>
            <div className="list-rows" style={{ borderTop: "1px solid var(--border)" }}>
              {sessions.map((session) => (
                <div className="list-row" key={session.id}>
                  <span className="feed-glyph">
                    <Monitor aria-hidden="true" />
                  </span>
                  <div className="grow">
                    <div className="row-title">
                      {session.device} {session.current ? <span className="badge badge-success" style={{ marginLeft: 6 }}>This device</span> : null}
                    </div>
                    <div className="row-sub">
                      {session.place} · {session.time}
                    </div>
                  </div>
                  {session.current ? (
                    <span style={{ fontSize: 10, color: "var(--ink-3)" }}>Current</span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setSessions((current) => current.filter((item) => item.id !== session.id));
                        push({ tone: "info", title: "Session revoked", description: session.device });
                      }}
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ marginTop: 14 }}
              onClick={() => {
                setSessions((current) => current.filter((item) => item.current));
                push({ tone: "success", title: "Signed out everywhere else" });
              }}
            >
              <LockKeyhole aria-hidden="true" /> Sign out other sessions
            </button>
          </div>
        ) : null}

        {tab === "appearance" ? (
          <div className="settings-narrow">
            <h2 className="settings-title">Appearance</h2>
            <p className="settings-sub">Both themes are designed, not inverted. The choice follows you across the app.</p>
            <div className="theme-options">
              {themeOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className="theme-option"
                    aria-pressed={themeMode === option.value}
                    onClick={() => chooseTheme(option.value)}
                  >
                    <span className="theme-preview" data-preview={option.value}>
                      <span className="tp-side" />
                      <span className="tp-main">
                        <span className="tp-bar" />
                        <span className="tp-line" />
                        <span className="tp-line short" />
                        <span className="tp-block" />
                      </span>
                    </span>
                    <span className="theme-option-label">
                      <Icon size={14} aria-hidden="true" /> {option.label}
                      <span>{option.desc}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="pref-group-label">Motion</p>
            <PrefRow title="Reduce motion" description="Turns off entrance animations and transitions in this browser, in addition to your system preference." checked={prefs.reduceMotion} onChange={(value) => updatePref("reduceMotion", value)} />
            <p className="hint" style={{ marginTop: 8 }}>
              We already respect <code>prefers-reduced-motion</code>. This switch forces the same behavior for this account.
            </p>
          </div>
        ) : null}
      </div>

      <Modal
        open={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setDeleteText("");
        }}
        title="Delete this account?"
        description="This is a demo, but the interaction is real: local data is removed and you are returned to sign in."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setDeleteOpen(false)}>
              Keep account
            </button>
            <button
              type="button"
              className="btn btn-danger"
              disabled={deleteText !== "DELETE"}
              onClick={() => {
                localStorage.removeItem("eduvance-store");
                localStorage.removeItem("eduvance-preferences");
                setDeleteOpen(false);
                push({ tone: "danger", title: "Account deleted · demo", description: "You have been signed out." });
                router.push("/login");
              }}
            >
              <Trash2 aria-hidden="true" /> Delete account
            </button>
          </>
        }
      >
        <div className="field">
          <label className="label" htmlFor="delete-confirm">
            Type <strong>DELETE</strong> to confirm
          </label>
          <input
            id="delete-confirm"
            className="input"
            value={deleteText}
            onChange={(event) => setDeleteText(event.target.value)}
            placeholder="DELETE"
            autoComplete="off"
          />
        </div>
        <p className="hint" style={{ marginTop: 8 }}>
          <ShieldCheck size={12} aria-hidden="true" style={{ display: "inline", marginRight: 4 }} />
          In production this would require re-authentication and a grace period.
        </p>
      </Modal>
    </>
  );
}
