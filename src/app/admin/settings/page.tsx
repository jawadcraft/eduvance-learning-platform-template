"use client";

import { useState, type ReactNode } from "react";
import { AlertTriangle, LogOut, Save, ShieldCheck, Upload } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToastStore } from "@/store/useToastStore";

type SettingsTab = "general" | "branding" | "enrollment" | "payments" | "email" | "security";
type DangerTarget = "maintenance" | "purge" | "transfer" | null;

interface SettingsState {
  platformName: string;
  supportEmail: string;
  timezone: string;
  language: string;
  maintenance: boolean;
  tagline: string;
  accent: string;
  logoName: string;
  selfEnrollment: boolean;
  approvalRequired: boolean;
  defaultVisibility: string;
  certificateThreshold: number;
  maxEnrollments: number;
  gifting: boolean;
  currency: string;
  taxRate: number;
  payoutSchedule: string;
  refundWindow: number;
  payMethods: string[];
  senderName: string;
  senderEmail: string;
  replyTo: string;
  digest: string;
  emailFooter: string;
  enforce2fa: boolean;
  sessionTimeout: string;
  passwordLength: number;
  sso: boolean;
  ipAllowlist: string;
}

const initialSettings: SettingsState = {
  platformName: "EDUVANCE",
  supportEmail: "support@eduvance.com",
  timezone: "UTC",
  language: "English (US)",
  maintenance: false,
  tagline: "Learn with intent.",
  accent: "var(--chart-1)",
  logoName: "",
  selfEnrollment: true,
  approvalRequired: false,
  defaultVisibility: "Catalogue",
  certificateThreshold: 80,
  maxEnrollments: 12,
  gifting: true,
  currency: "USD",
  taxRate: 8,
  payoutSchedule: "Twice monthly",
  refundWindow: 14,
  payMethods: ["Card", "PayPal", "Bank transfer", "Institution invoice"],
  senderName: "EDUVANCE",
  senderEmail: "hello@eduvance.com",
  replyTo: "support@eduvance.com",
  digest: "Weekly",
  emailFooter: "You are receiving this because you have an EDUVANCE account.",
  enforce2fa: true,
  sessionTimeout: "8 hours",
  passwordLength: 10,
  sso: true,
  ipAllowlist: "",
};

function SettingsRow({
  title,
  description,
  htmlFor,
  children,
}: {
  title: string;
  description: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="settings-row">
      <div className="copy">
        {htmlFor ? (
          <label className="settings-title" htmlFor={htmlFor}>
            {title}
          </label>
        ) : (
          <strong className="settings-title">{title}</strong>
        )}
        <p>{description}</p>
      </div>
      <div className="control">{children}</div>
    </div>
  );
}

export default function AdminSettingsPage() {
  const push = useToastStore((state) => state.push);
  const [tab, setTab] = useState<SettingsTab>("general");
  const [settings, setSettings] = useState<SettingsState>(initialSettings);
  const [saved, setSaved] = useState<SettingsState>(initialSettings);
  const [dangerTarget, setDangerTarget] = useState<DangerTarget>(null);

  const dirty = JSON.stringify(settings) !== JSON.stringify(saved);

  const update = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const save = () => {
    setSaved(settings);
    push({ title: "Settings saved", description: "Changes are live for the next request.", tone: "success" });
  };

  const discard = () => {
    setSettings(saved);
    push({ title: "Changes discarded", description: "Back to the last saved configuration.", tone: "info" });
  };

  const togglePayMethod = (method: string) => {
    update(
      "payMethods",
      settings.payMethods.includes(method)
        ? settings.payMethods.filter((item) => item !== method)
        : [...settings.payMethods, method],
    );
  };

  const confirmDanger = () => {
    if (dangerTarget === "maintenance") {
      setSettings((prev) => ({ ...prev, maintenance: true }));
      setSaved((prev) => ({ ...prev, maintenance: true }));
      push({ title: "Maintenance mode enabled", description: "Public pages keep rendering; sign-in is paused.", tone: "warning" });
    } else if (dangerTarget === "purge") {
      push({ title: "Purge queued", description: "Demo content will be removed in the next maintenance job.", tone: "warning" });
    } else if (dangerTarget === "transfer") {
      push({ title: "Transfer started", description: "The new owner must confirm from their inbox.", tone: "info" });
    }
    setDangerTarget(null);
  };

  const dangerCopy = {
    maintenance: {
      title: "Enable maintenance mode?",
      description: "Learners and instructors see a maintenance page until you turn it off.",
      confirm: "Enable maintenance mode",
    },
    purge: {
      title: "Purge demo content?",
      description: "Removes seeded courses, enrollments, and editorial drafts from this environment.",
      confirm: "Purge demo content",
    },
    transfer: {
      title: "Transfer platform ownership?",
      description: "The new owner receives a confirmation email and becomes the only super admin.",
      confirm: "Start transfer",
    },
  };

  return (
    <>
      <PageHeader
        title="Settings"
        description="Platform configuration. Changes stay in this session until you save them."
        actions={
          <span className={`badge ${dirty ? "badge-warning" : "badge-success"}`}>{dirty ? "Unsaved changes" : "Up to date"}</span>
        }
      />

      <div style={{ marginBottom: "var(--space-4)" }}>
        <Tabs
          ariaLabel="Settings section"
          value={tab}
          onChange={(value) => setTab(value as SettingsTab)}
          items={[
            { value: "general", label: "General" },
            { value: "branding", label: "Branding" },
            { value: "enrollment", label: "Enrollment" },
            { value: "payments", label: "Payments" },
            { value: "email", label: "Email" },
            { value: "security", label: "Security" },
          ]}
        />
      </div>

      {tab === "general" ? (
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">General</h2>
              <p className="card-subtitle">Identity and locale for the whole platform.</p>
            </div>
          </div>
          <div className="card-body settings-fields">
            <SettingsRow title="Platform name" description="Appears in the sidebar, emails, and certificates." htmlFor="set-name">
              <input id="set-name" className="input" value={settings.platformName} onChange={(event) => update("platformName", event.target.value)} />
            </SettingsRow>
            <SettingsRow title="Support email" description="Shown on help pages and used as the reply-to default." htmlFor="set-support">
              <input
                id="set-support"
                className="input"
                type="email"
                value={settings.supportEmail}
                onChange={(event) => update("supportEmail", event.target.value)}
              />
            </SettingsRow>
            <SettingsRow title="Timezone" description="Used for reports, payouts, and scheduled announcements." htmlFor="set-timezone">
              <select id="set-timezone" className="select" value={settings.timezone} onChange={(event) => update("timezone", event.target.value)}>
                {["UTC", "Asia/Karachi", "Europe/Berlin", "America/New_York", "America/Los_Angeles", "Asia/Kolkata", "Asia/Tokyo"].map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </SettingsRow>
            <SettingsRow title="Default language" description="New accounts start here. Learners can change it later." htmlFor="set-language">
              <select id="set-language" className="select" value={settings.language} onChange={(event) => update("language", event.target.value)}>
                {["English (US)", "English (UK)", "Spanish", "French", "German", "Portuguese"].map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
            </SettingsRow>
            <SettingsRow title="Maintenance mode" description="Sign-in is paused and a maintenance notice replaces the auth screens.">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.maintenance}
                  onChange={(event) => update("maintenance", event.target.checked)}
                  aria-label="Maintenance mode"
                />
                <span>{settings.maintenance ? "On" : "Off"}</span>
              </label>
            </SettingsRow>
          </div>
        </section>
      ) : null}

      {tab === "branding" ? (
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Branding</h2>
              <p className="card-subtitle">The bits learners actually see.</p>
            </div>
          </div>
          <div className="card-body settings-fields">
            <SettingsRow title="Tagline" description="Used on the sign-in screen and email headers." htmlFor="set-tagline">
              <input id="set-tagline" className="input" value={settings.tagline} onChange={(event) => update("tagline", event.target.value)} />
            </SettingsRow>
            <SettingsRow title="Accent" description="Applied to focus states and the role accent in the console." htmlFor="set-accent">
              <select id="set-accent" className="select" value={settings.accent} onChange={(event) => update("accent", event.target.value)}>
                <option value="var(--chart-1)">Violet</option>
                <option value="var(--chart-2)">Teal</option>
                <option value="var(--chart-3)">Amber</option>
                <option value="var(--chart-4)">Lilac</option>
                <option value="var(--chart-5)">Rose</option>
                <option value="var(--success)">Green</option>
              </select>
            </SettingsRow>
            <SettingsRow title="Logo" description="SVG or PNG, at least 240px wide. Shown in the sidebar and emails.">
              <div>
                <label className="dropzone" style={{ padding: "var(--space-5)" }}>
                  <Upload aria-hidden="true" />
                  <span className="dropzone-title">Choose a file</span>
                  <span className="dropzone-hint">SVG, PNG, or WebP up to 1 MB</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) {
                        update("logoName", file.name);
                        push({ title: "Logo selected", description: `${file.name} is ready to upload when you save.`, tone: "info" });
                      }
                    }}
                  />
                </label>
                {settings.logoName ? (
                  <div className="file-row" style={{ marginTop: "var(--space-2)" }}>
                    <span className="file-name">{settings.logoName}</span>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => update("logoName", "")}>
                      Remove
                    </button>
                  </div>
                ) : null}
              </div>
            </SettingsRow>
          </div>
        </section>
      ) : null}

      {tab === "enrollment" ? (
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Enrollment</h2>
              <p className="card-subtitle">Who can join a course, and when.</p>
            </div>
          </div>
          <div className="card-body settings-fields">
            <SettingsRow title="Self enrollment" description="Learners can enroll in a course without an invitation.">
              <label className="switch">
                <input type="checkbox" checked={settings.selfEnrollment} onChange={(event) => update("selfEnrollment", event.target.checked)} aria-label="Self enrollment" />
                <span>{settings.selfEnrollment ? "Allowed" : "Invite only"}</span>
              </label>
            </SettingsRow>
            <SettingsRow title="Approval required" description="Instructor must approve each enrollment request.">
              <label className="switch">
                <input type="checkbox" checked={settings.approvalRequired} onChange={(event) => update("approvalRequired", event.target.checked)} aria-label="Enrollment approval" />
                <span>{settings.approvalRequired ? "Required" : "Automatic"}</span>
              </label>
            </SettingsRow>
            <SettingsRow title="Default course visibility" description="Applies to new courses until the instructor changes it." htmlFor="set-visibility">
              <select id="set-visibility" className="select" value={settings.defaultVisibility} onChange={(event) => update("defaultVisibility", event.target.value)}>
                <option value="Catalogue">Catalogue</option>
                <option value="Link only">Link only</option>
                <option value="Private">Private</option>
              </select>
            </SettingsRow>
            <SettingsRow title="Certificate threshold" description="Minimum completion percentage before a certificate is issued." htmlFor="set-cert">
              <input
                id="set-cert"
                className="input"
                type="number"
                min={50}
                max={100}
                value={settings.certificateThreshold}
                onChange={(event) => update("certificateThreshold", Number(event.target.value))}
              />
            </SettingsRow>
            <SettingsRow title="Max active enrollments" description="Per learner, excluding completed courses." htmlFor="set-max-enrollments">
              <input
                id="set-max-enrollments"
                className="input"
                type="number"
                min={1}
                max={50}
                value={settings.maxEnrollments}
                onChange={(event) => update("maxEnrollments", Number(event.target.value))}
              />
            </SettingsRow>
            <SettingsRow title="Course gifting" description="Allow learners to buy a course for someone else.">
              <label className="switch">
                <input type="checkbox" checked={settings.gifting} onChange={(event) => update("gifting", event.target.checked)} aria-label="Course gifting" />
                <span>{settings.gifting ? "Enabled" : "Disabled"}</span>
              </label>
            </SettingsRow>
          </div>
        </section>
      ) : null}

      {tab === "payments" ? (
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Payments</h2>
              <p className="card-subtitle">Currency, tax, payouts, and the refund policy.</p>
            </div>
          </div>
          <div className="card-body settings-fields">
            <SettingsRow title="Currency" description="All prices and invoices are issued in this currency." htmlFor="set-currency">
              <select id="set-currency" className="select" value={settings.currency} onChange={(event) => update("currency", event.target.value)}>
                {["USD", "EUR", "GBP", "CAD"].map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </SettingsRow>
            <SettingsRow title="Tax rate" description="Applied to course purchases where tax is not collected by the provider." htmlFor="set-tax">
              <input
                id="set-tax"
                className="input"
                type="number"
                min={0}
                max={30}
                value={settings.taxRate}
                onChange={(event) => update("taxRate", Number(event.target.value))}
              />
            </SettingsRow>
            <SettingsRow title="Payout schedule" description="When instructor balances are released." htmlFor="set-payout">
              <select id="set-payout" className="select" value={settings.payoutSchedule} onChange={(event) => update("payoutSchedule", event.target.value)}>
                {["Weekly", "Twice monthly", "Monthly"].map((schedule) => (
                  <option key={schedule} value={schedule}>
                    {schedule}
                  </option>
                ))}
              </select>
            </SettingsRow>
            <SettingsRow title="Refund window" description="Days after purchase when a refund is still allowed." htmlFor="set-refund">
              <input
                id="set-refund"
                className="input"
                type="number"
                min={0}
                max={60}
                value={settings.refundWindow}
                onChange={(event) => update("refundWindow", Number(event.target.value))}
              />
            </SettingsRow>
            <SettingsRow title="Payment methods" description="What appears at checkout.">
              <div className="chip-row">
                {["Card", "PayPal", "Bank transfer", "Institution invoice"].map((method) => (
                  <label className="check" key={method}>
                    <input type="checkbox" checked={settings.payMethods.includes(method)} onChange={() => togglePayMethod(method)} />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
            </SettingsRow>
          </div>
        </section>
      ) : null}

      {tab === "email" ? (
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Email</h2>
              <p className="card-subtitle">Transactional and digest mail sent on behalf of the platform.</p>
            </div>
          </div>
          <div className="card-body settings-fields">
            <SettingsRow title="Sender name" description="The name recipients see in their inbox." htmlFor="set-sender-name">
              <input id="set-sender-name" className="input" value={settings.senderName} onChange={(event) => update("senderName", event.target.value)} />
            </SettingsRow>
            <SettingsRow title="Sender email" description="Must be a verified domain. SPF and DKIM are checked on save." htmlFor="set-sender-email">
              <input
                id="set-sender-email"
                className="input"
                type="email"
                value={settings.senderEmail}
                onChange={(event) => update("senderEmail", event.target.value)}
              />
            </SettingsRow>
            <SettingsRow title="Reply-to" description="Where replies land when a learner answers an email." htmlFor="set-reply-to">
              <input id="set-reply-to" className="input" type="email" value={settings.replyTo} onChange={(event) => update("replyTo", event.target.value)} />
            </SettingsRow>
            <SettingsRow title="Digest frequency" description="How often learners get the summary email." htmlFor="set-digest">
              <select id="set-digest" className="select" value={settings.digest} onChange={(event) => update("digest", event.target.value)}>
                {["Daily", "Weekly", "Monthly", "Off"].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </SettingsRow>
            <SettingsRow title="Footer text" description="Appended to every outgoing email." htmlFor="set-email-footer">
              <textarea
                id="set-email-footer"
                className="textarea"
                value={settings.emailFooter}
                onChange={(event) => update("emailFooter", event.target.value)}
              />
            </SettingsRow>
          </div>
        </section>
      ) : null}

      {tab === "security" ? (
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Security</h2>
              <p className="card-subtitle">Sessions, sign-in policy, and access restrictions.</p>
            </div>
          </div>
          <div className="card-body settings-fields">
            <SettingsRow title="Require 2FA for staff" description="Admins and support agents must use a second factor.">
              <label className="switch">
                <input type="checkbox" checked={settings.enforce2fa} onChange={(event) => update("enforce2fa", event.target.checked)} aria-label="Require two-factor authentication" />
                <span>{settings.enforce2fa ? "Required" : "Optional"}</span>
              </label>
            </SettingsRow>
            <SettingsRow title="Session timeout" description="Idle time before a user is signed out." htmlFor="set-session">
              <select id="set-session" className="select" value={settings.sessionTimeout} onChange={(event) => update("sessionTimeout", event.target.value)}>
                {["30 minutes", "1 hour", "8 hours", "24 hours", "7 days"].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </SettingsRow>
            <SettingsRow title="Minimum password length" description="Applies the next time a password is set, not to existing ones." htmlFor="set-password-length">
              <input
                id="set-password-length"
                className="input"
                type="number"
                min={8}
                max={32}
                value={settings.passwordLength}
                onChange={(event) => update("passwordLength", Number(event.target.value))}
              />
            </SettingsRow>
            <SettingsRow title="Institution SSO" description="Allow SAML and OIDC sign-in for institution workspaces.">
              <label className="switch">
                <input type="checkbox" checked={settings.sso} onChange={(event) => update("sso", event.target.checked)} aria-label="Institution SSO" />
                <span>{settings.sso ? "Enabled" : "Disabled"}</span>
              </label>
            </SettingsRow>
            <SettingsRow title="IP allowlist" description="Restrict admin console access. One CIDR range per line." htmlFor="set-allowlist">
              <textarea
                id="set-allowlist"
                className="textarea"
                style={{ minHeight: 90 }}
                value={settings.ipAllowlist}
                onChange={(event) => update("ipAllowlist", event.target.value)}
                placeholder={"203.0.113.0/24\n198.51.100.10/32"}
              />
            </SettingsRow>
            <SettingsRow title="Active sessions" description="Sign out every browser, including this one, except after saving.">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => push({ title: "Sessions revoked", description: "Everyone will sign in again on their next request.", tone: "warning" })}
              >
                <LogOut aria-hidden="true" /> Sign out all sessions
              </button>
            </SettingsRow>
          </div>
        </section>
      ) : null}

      <section className="card danger-zone" style={{ marginTop: "var(--space-5)" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Danger zone</h2>
            <p className="card-subtitle">These actions affect the whole platform. Each one asks for confirmation.</p>
          </div>
          <AlertTriangle size={18} aria-hidden="true" style={{ color: "var(--danger)" }} />
        </div>
        <div className="card-body" style={{ paddingTop: "var(--space-2)" }}>
          <div className="danger-row">
            <div>
              <strong>Maintenance mode</strong>
              <p className="hint">Pause sign-in while you run a migration or restore.</p>
            </div>
            <button type="button" className="btn btn-danger-soft btn-sm" onClick={() => setDangerTarget("maintenance")}>
              Enable
            </button>
          </div>
          <div className="danger-row">
            <div>
              <strong>Purge demo content</strong>
              <p className="hint">Remove seeded courses, enrollments, and drafts from this environment.</p>
            </div>
            <button type="button" className="btn btn-danger-soft btn-sm" onClick={() => setDangerTarget("purge")}>
              Purge
            </button>
          </div>
          <div className="danger-row">
            <div>
              <strong>Transfer ownership</strong>
              <p className="hint">Hand the super admin role to another verified account.</p>
            </div>
            <button type="button" className="btn btn-danger-soft btn-sm" onClick={() => setDangerTarget("transfer")}>
              Transfer
            </button>
          </div>
        </div>
      </section>

      <div className="save-bar">
        <span className="status">
          <ShieldCheck size={15} aria-hidden="true" style={{ color: dirty ? "var(--warning)" : "var(--success)" }} />
          {dirty ? "Unsaved changes in this session" : "All settings saved"}
        </span>
        <span style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
          <button type="button" className="btn btn-secondary" onClick={discard} disabled={!dirty}>
            Discard
          </button>
          <button type="button" className="btn btn-primary" onClick={save} disabled={!dirty}>
            <Save aria-hidden="true" /> Save changes
          </button>
        </span>
      </div>

      <ConfirmDialog
        open={Boolean(dangerTarget)}
        onClose={() => setDangerTarget(null)}
        onConfirm={confirmDanger}
        title={dangerTarget ? dangerCopy[dangerTarget].title : "Confirm action"}
        description={dangerTarget ? dangerCopy[dangerTarget].description : undefined}
        confirmLabel={dangerTarget ? dangerCopy[dangerTarget].confirm : "Confirm"}
      >
        <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)", lineHeight: 1.6 }}>
          Type-safe demo environments still deserve a second look. This is logged with your account in the audit trail.
        </p>
      </ConfirmDialog>
    </>
  );
}
