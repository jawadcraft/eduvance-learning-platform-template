"use client";

import { useMemo, useState } from "react";
import { CalendarClock, Eye, Megaphone, Send, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";
import { Modal } from "@/components/ui/Overlays";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { formatDate, formatNumber } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { initialAnnouncements, type Announcement } from "@/features/admin/data";

const audiences = ["All users", "Students", "Instructors", "Institution admins", "Support agents"];

interface FormErrors {
  title?: string;
  body?: string;
  schedule?: string;
  channels?: string;
}

export default function AdminAnnouncementsPage() {
  const push = useToastStore((state) => state.push);
  const [items, setItems] = useState<Announcement[]>(() => initialAnnouncements.map((item) => ({ ...item })));
  const [title, setTitle] = useState("");
  const [audience, setAudience] = useState(audiences[0]);
  const [body, setBody] = useState("");
  const [scheduleAt, setScheduleAt] = useState("");
  const [channels, setChannels] = useState<string[]>(["In-app"]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [filter, setFilter] = useState<"all" | "sent" | "scheduled">("all");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.status === filter)),
    [items, filter],
  );
  const previewItem = items.find((item) => item.id === previewId) ?? null;
  const deleteItem = items.find((item) => item.id === deleteId) ?? null;

  const toggleChannel = (channel: string) => {
    setChannels((prev) => (prev.includes(channel) ? prev.filter((item) => item !== channel) : [...prev, channel]));
    setErrors((prev) => ({ ...prev, channels: undefined }));
  };

  const validate = (mode: "now" | "schedule"): FormErrors => {
    const next: FormErrors = {};
    if (title.trim().length < 4) next.title = "Give the announcement a clear title.";
    if (body.trim().length < 20) next.body = "Write at least a sentence (20 characters).";
    if (!channels.length) next.channels = "Pick at least one delivery channel.";
    if (mode === "schedule") {
      if (!scheduleAt) next.schedule = "Choose when it should go out.";
      else if (new Date(scheduleAt).getTime() < Date.now()) next.schedule = "Pick a date in the future.";
    }
    return next;
  };

  const publish = (mode: "now" | "schedule") => {
    const next = validate(mode);
    setErrors(next);
    if (Object.keys(next).length) {
      push({ title: "Announcement not sent", description: "Fix the highlighted fields first.", tone: "warning" });
      return;
    }
    const item: Announcement = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      audience,
      body: body.trim(),
      status: mode === "schedule" ? "scheduled" : "sent",
      date: mode === "schedule" ? scheduleAt.slice(0, 10) : new Date().toISOString().slice(0, 10),
      author: "Mehwish Baig",
      channels,
      opens: mode === "schedule" ? undefined : 0,
    };
    setItems((prev) => [item, ...prev]);
    setTitle("");
    setBody("");
    setScheduleAt("");
    setErrors({});
    push({
      title: mode === "schedule" ? "Announcement scheduled" : "Announcement sent",
      description: `${item.title} · ${audience}`,
      tone: "success",
    });
  };

  const confirmDelete = () => {
    if (!deleteItem) return;
    setItems((prev) => prev.filter((item) => item.id !== deleteItem.id));
    push({ title: "Announcement deleted", description: deleteItem.title, tone: "warning" });
    setDeleteId(null);
  };

  return (
    <>
      <PageHeader
        title="Announcements"
        description="Write once, reach the right audience. Sent announcements stay in the archive with their delivery record."
      />

      <div className="announce-layout">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Compose announcement</h2>
              <p className="card-subtitle">
                Reaches {audience.toLowerCase()} through {channels.length ? channels.join(" + ") : "no channel yet"}
              </p>
            </div>
            <span className="badge badge-warning">Admin only</span>
          </div>
          <div className="card-body">
            <div className="field">
              <label className="label" htmlFor="ann-title">
                Title
              </label>
              <input
                id="ann-title"
                className="input"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setErrors((prev) => ({ ...prev, title: undefined }));
                }}
                placeholder="What is changing, in one line"
                aria-invalid={Boolean(errors.title)}
              />
              {errors.title ? <p className="error-text">{errors.title}</p> : null}
            </div>

            <div className="field-row" style={{ marginTop: "var(--space-4)" }}>
              <div className="field">
                <label className="label" htmlFor="ann-audience">
                  Audience
                </label>
                <select id="ann-audience" className="select" value={audience} onChange={(event) => setAudience(event.target.value)}>
                  {audiences.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="label" htmlFor="ann-schedule">
                  Schedule for <span className="optional">(optional)</span>
                </label>
                <input
                  id="ann-schedule"
                  className="input"
                  type="datetime-local"
                  value={scheduleAt}
                  onChange={(event) => {
                    setScheduleAt(event.target.value);
                    setErrors((prev) => ({ ...prev, schedule: undefined }));
                  }}
                  aria-invalid={Boolean(errors.schedule)}
                />
                {errors.schedule ? <p className="error-text">{errors.schedule}</p> : null}
              </div>
            </div>

            <div className="field" style={{ marginTop: "var(--space-4)" }}>
              <span className="label">Delivery channels</span>
              <div className="chip-row">
                {["In-app", "Email"].map((channel) => (
                  <label className="check" key={channel}>
                    <input type="checkbox" checked={channels.includes(channel)} onChange={() => toggleChannel(channel)} />
                    <span>{channel}</span>
                  </label>
                ))}
              </div>
              {errors.channels ? <p className="error-text">{errors.channels}</p> : null}
            </div>

            <div className="field" style={{ marginTop: "var(--space-4)" }}>
              <label className="label" htmlFor="ann-body">
                Message
              </label>
              <textarea
                id="ann-body"
                className="textarea"
                style={{ minHeight: 150 }}
                value={body}
                onChange={(event) => {
                  setBody(event.target.value);
                  setErrors((prev) => ({ ...prev, body: undefined }));
                }}
                placeholder="Say what changed, who it affects, and what people should do next."
                aria-invalid={Boolean(errors.body)}
              />
              <div className="admin-row">
                {errors.body ? <p className="error-text">{errors.body}</p> : <p className="hint">Plain language beats ceremony.</p>}
                <span className="char-count">{body.length} characters</span>
              </div>
            </div>

            <div className="form-actions" style={{ marginTop: "var(--space-4)" }}>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setTitle("");
                  setBody("");
                  setScheduleAt("");
                  setErrors({});
                }}
              >
                Clear
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => publish("schedule")}>
                <CalendarClock aria-hidden="true" /> Schedule
              </button>
              <button type="button" className="btn btn-primary" onClick={() => publish("now")}>
                <Send aria-hidden="true" /> Send now
              </button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Announcement archive</h2>
              <p className="card-subtitle">{items.length} total · newest first</p>
            </div>
            <div className="segmented" role="group" aria-label="Announcement filter">
              {(["all", "sent", "scheduled"] as const).map((option) => (
                <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>
                  {option === "all" ? "All" : option === "sent" ? "Sent" : "Scheduled"}
                </button>
              ))}
            </div>
          </div>
          <div className="card-body" style={{ paddingTop: "var(--space-2)" }}>
            {filtered.map((item) => (
              <div className="announce-item" key={item.id}>
                <div className="announce-item-head">
                  <h3>{item.title}</h3>
                  <StatusBadge status={item.status} tone={item.status === "sent" ? "success" : "info"} />
                  <span className="badge badge-neutral">{item.audience}</span>
                </div>
                <p>{item.body}</p>
                <div className="admin-row">
                  <span className="admin-meta">
                    {formatDate(item.date)} · {item.author} · {item.channels.join(" + ")}
                    {typeof item.opens === "number" ? ` · ${formatNumber(item.opens)} opens` : ""}
                  </span>
                  <span style={{ display: "flex", gap: 2 }}>
                    <button
                      type="button"
                      className="btn-icon btn-icon-sm"
                      aria-label={`Preview ${item.title}`}
                      onClick={() => setPreviewId(item.id)}
                    >
                      <Eye aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn-icon btn-icon-sm"
                      aria-label={`Delete ${item.title}`}
                      onClick={() => setDeleteId(item.id)}
                    >
                      <Trash2 aria-hidden="true" />
                    </button>
                  </span>
                </div>
              </div>
            ))}
            {!filtered.length ? (
              <EmptyState
                icon={<Megaphone aria-hidden="true" />}
                title="Nothing in this filter"
                description="Sent and scheduled announcements appear here as soon as you publish one."
                action={
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFilter("all")}>
                    Show all
                  </button>
                }
              />
            ) : null}
          </div>
        </div>
      </div>

      <Modal
        open={Boolean(previewItem)}
        onClose={() => setPreviewId(null)}
        title="Announcement preview"
        description="This is what the audience sees in the in-app inbox."
        footer={
          <button type="button" className="btn btn-secondary" onClick={() => setPreviewId(null)}>
            Close preview
          </button>
        }
      >
        {previewItem ? (
          <div className="announce-preview">
            <div className="announce-preview-head">
              <span className="feed-glyph" data-tone="warning" aria-hidden="true">
                <Megaphone />
              </span>
              <div>
                <p className="admin-meta">EDUVANCE · {previewItem.audience}</p>
                <p className="admin-meta">{formatDate(previewItem.date)}</p>
              </div>
            </div>
            <h3>{previewItem.title}</h3>
            <p>{previewItem.body}</p>
            <div className="chip-row">
              {previewItem.channels.map((channel) => (
                <span key={channel} className="badge badge-neutral">
                  {channel}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteItem)}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Delete announcement?"
        confirmLabel="Delete"
        description={deleteItem ? `“${deleteItem.title}” leaves the archive.` : undefined}
      >
        <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)" }}>
          {deleteItem?.status === "scheduled"
            ? "This scheduled announcement will not be sent."
            : "People who already received it keep their copy; only the archive record is removed."}
        </p>
      </ConfirmDialog>
    </>
  );
}
